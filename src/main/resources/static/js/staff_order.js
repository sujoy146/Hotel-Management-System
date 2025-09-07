var pageNum=1;
var pageSize=8;
var l;

$(document).ready(function(){
	getorderList();
	$("#pre").on('click',function(){
		getPre();
	});
	$("#next").on('click',function(){
		getNext();
	});

})

// Check if object/JSON is empty → return 1 if empty, 0 if not
function isEmptyObject(e) {
	var t;
	for (t in e)
		return 0;
	return 1;
}



var list;
function getorderList(){
	$.ajax({
		type:"post",
		url:"../order/getAllOrder.do",
		dataType:"JSON",
		data:{
			"pageNum":pageNum,
			"pageSize":pageSize
		},
		success:function(data){
			if(isEmptyObject(data.List)&&pageNum>0){
				pageNum=pageNum-1;
				getorderList();
			}
			else{
				list=data.List;
				var htmlStr=" ";
				var btnStr=" ";
				var state=" ";
				var sdate;
				var edate;
				l=0;
				$("#pre").css("display","block");
				$("#next").css("display","block");
				$("#orderList").empty();
				$("#orderList").append("<tr><th>Guest Name</th><th>ID Number</th><th>Start Date</th><th>End Date</th><th>Total Amount</th><th>Status</th><th>Actions</th></tr>")
				for(i in list){
					sdate=/\d{4}-\d{1,2}-\d{1,2}/g.exec(list[i].starttime);
					edate=/\d{4}-\d{1,2}-\d{1,2}/g.exec(list[i].endtime);
					if(list[i].state=="0"){
						state="Unpaid";
						btnStr="<input type=\"button\"  class=\"btn btn-info\" data-roomid=\""+list[i].roomid+"\" id=\"showRoom\"  data-toggle=\"modal\" data-target=\"#showRoomT\" value=\"View Room\"> <input type=\"button\"  class=\"btn btn-success\"  data-orderid=\""+list[i].orderid+"\" id=\"setPaied\" value=\"Mark Paid\"> <input type=\"button\"  class=\"btn btn-danger\"  data-orderid=\""+list[i].orderid+"\" id=\"setNone\" value=\"Cancel\">";
					}
					else if(list[i].state=="1"){
						state="Paid";
						btnStr="<input type=\"button\"  class=\"btn btn-info\" data-roomid=\""+list[i].roomid+"\" id=\"showRoom\"  data-toggle=\"modal\" data-target=\"#showRoomT\" value=\"View Room\"> <input type=\"button\"  class=\"btn btn-success\"  data-orderid=\""+list[i].orderid+"\" id=\"setFinish\" value=\"Check Out\">";
					}
					else if(list[i].state=="2"){
						state="Completed";
						btnStr="<input type=\"button\"  class=\"btn btn-info\" data-roomid=\""+list[i].roomid+"\" id=\"showRoom\"  data-toggle=\"modal\" data-target=\"#showRoomT\" value=\"View Room\">";
					}
					else{
						state="Cancelled";
						btnStr="<input type=\"button\"  class=\"btn btn-info\" data-roomid=\""+list[i].roomid+"\" id=\"showRoom\"  data-toggle=\"modal\" data-target=\"#showRoomT\" value=\"View Room\">";
					}
					htmlStr="<tr data-orderid=\""+list[i].orderid+"\"><td>"+list[i].householdname+"</td><td>"+list[i].id+"</td><td>"+sdate+"</td><td>"+edate+"</td><td>"+list[i].money+"</td><td>"+state+"</td><td>"+btnStr+"</td></tr>";
					$("#orderList").append(htmlStr);
					l++;
				}
				if(pageNum=="1") $("#pre").css("display","none");
				if(pageSize>l) $("#next").css("display","none");
				btnOn();
			}

		},
		error:function(){
			alert("Error fetching order list")
		}
	})
}

function btnOn(){

	$("input").filter("#setPageBtn").on('click',function( ){
		setPage( );
	});
	$("input").filter("#showRoom").on('click',function(event){
		showRoom(event);
	})
	$("input").filter("#setPaied").on('click',function(event){
		setState(event,"1");
	});
	$("input").filter("#setFinish").on('click',function(event){
		setState(event,"2");
	});
	$("input").filter("#setNone").on('click',function(event){
		setState(event,"3");
	});

}

function getPre(){
	pageNum=pageNum-1;
	getorderList();
}

function getNext(){
	pageNum=pageNum+1;
	getorderList();
}

function setState(event,alter){
	var orderid=$(event.target).data("orderid");
	$.ajax({
		type:"POST",
		url:"../order/updateOrderState.do",
		dataType:"JSON",
		data:{
			"orderid":orderid,
			"state":alter
		},
		success:function(data){
			if(data.code==0){
				alert("Updated successfully");
				getorderList();
			}
			else
				alert("Update failed")
		},
		error:function(){
			alert("Error updating information");
		}
	})
}

function setPage(){

	if($("#inputPage").val()<0 || $("#inputPage").val()==0)
		alert("Please enter a valid page number");
	else{
		pageNum=$("#inputPage").val();
		getorderList();
	}

}

function showRoom(event){
	var roomid=$(event.target).data("roomid");
	$.ajax({
		type:"POST",
		url:"../room/getRoomById.do",
		dataType:"JSON",
		data:{
			"roomid":roomid
		},
		success:function(data){
			if(data.code==0){
				var htmlStr=" ";
				var state=" ";
				var type=" ";
				var room=data.room;
				$("#roomTable").empty();
				if(room.state=="0")
					state="Out of Service";
				else if(room.state=="1")
					state="Available";
				else if(room.state=="2")
					state="Booked (Occupied)";
				else
					state="Needs Cleaning";
				if(room.type=="1")
					type="Single Room";
				else if(room.type=="2")
					type="Double Room";
				else if(room.type=="3")
					type="Queen Room";
				else
					type="Suite";
				htmlStr="<tr><th>Location</th><td>"+room.local+"</td></tr><tr><th>Price</th><td>"+room.money+"</td></tr><tr><th>Type</th><td>"+type+"</td></tr><tr><th>Status</th><td>"+state+"</td></tr>"
				$("#roomTable").append(htmlStr);
			}
			else
				alert("Fetch failed")
		},
		error:function(){
			alert("Error fetching information");
		}
	})
}
