(function($){
	$.getData=function(name){
		var reg=new RegExp("(^|&)"+name+"=([^&]+)(&|$)?");
		var result = window.location.search.substr(1).match(reg);
		if (result!= null) return result[2]; return null;		
	}
})(jQuery);

var staffid=$.getData("userid");
var pageNum=1;
var pageSize=8;
var choose;
var l;

$(document).ready(function(){
	getroomList();

	$('#dateStart').datepicker({
		language: 'zh-CN',
		format: 'yyyy-mm-dd',
		autoclose: true
	}).on('changeDate',function(e){
		var startTime = e.date;
		$('#dateEnd').datepicker('setStartDate',startTime);
	});

	$('#dateEnd').datepicker({
		language: 'zh-CN',
		format: 'yyyy-mm-dd',
		autoclose: true
	}).on('changeDate',function(e){
		var endTime = e.date;
		$('#dateStart').datepicker('setEndDate',endTime);
	});


	$("#pre").on('click',function(){
		getPre();
	});
	$("#next").on('click',function(){
		getNext();
	});
	$("#addOrder").on('click',function(){
		addOrder();
	});

})


// Check if object/JSON is empty → return 1 if empty, else 0
function isEmptyObject(e) {
	var t;
	for (t in e)
		return 0;
	return 1;
}

// Check if string is empty → return 1 if empty, else 0
function isEmptyString(str){
	if(str=='null'||str=='')
		return 1;
	return 0;
}


var list;
function getroomList(){
	$.ajax({
		type:"post",
		url:"../room/getRoom.do",
		dataType:"JSON",
		data:{
			"state":"1",
			"type":"-1",
			"pageNum":pageNum,
			"pageSize":pageSize
		},
		success:function(data){
			if(isEmptyObject(data.List)&&pageNum>0){
				pageNum=pageNum-1;
				getroomList();
			}
			else{
				list=data.List;
				var power=" ";
				var htmlStr=" ";
				var btnStr=" ";
				var state=" ";
				var type=" ";
				l=0;
				$("#pre").css("display","block");
				$("#next").css("display","block");
				$("#roomList").empty();
				$("#roomList").append("<tr><th>Location</th><th>Price</th><th>Status</th><th>Type</th><th>Action</th></tr>");
				state="Available";
				for(i in list){
					if(list[i].type=="1")
						type="Single Room";
					else if(list[i].type=="2")
						type="Double Room";
					else if(list[i].type=="3")
						type="King Room";
					else
						type="Suite"
					btnStr="<input type=\"button\" class=\"btn btn-success\" data-roomid=\""+list[i].roomid+"\" id=\"chooseRoomBtn\" data-toggle=\"modal\" data-target=\"#chooseRoom\" value=\"Create Order\">";
					htmlStr="<tr data-roomid=\""+list[i].roomid+"\"><td>"+list[i].local+"</td><td>"+list[i].money+"</td><td>"+state+"</td><td>"+type+"</td><td>"+btnStr+"</td></tr>";
					$("#roomList").append(htmlStr);
					l++;
				}
				if(pageNum=="1") $("#pre").css("display","none");
				if(pageSize>l) $("#next").css("display","none");
				btnOn();
			}

		},
		error:function(){
			alert("Error fetching room list")
		}
	})
}

function btnOn(){;
	$("input").filter("#setPageBtn").on('click',function( ){
		setPage( );
	});
	$("input").filter("#chooseRoomBtn").on('click',function(event){
		chooseRoomBtn(event);
	});
}

function getPre(){
	pageNum=pageNum-1;
	getroomList();
}

function getNext(){
	pageNum=pageNum+1;
	getroomList();
}

function setPage(){
	if($("#inputPage").val()<0 || $("#inputPage").val()==0)
		alert("Please enter a valid page number");
	else{
		pageNum=$("#inputPage").val();
		getroomList();
	}

}

function chooseRoomBtn(event){
	var roomid=$(event.target).data("roomid");
	choose=roomid;
	for(i in list){
		if(list[i].roomid=roomid){
			$("span").filter("#inputLocal").text(list[i].local);
		}
	}
}

function addOrder(){
	if(isEmptyString($("#inputName").val())||isEmptyString($("#inputId").val())||isEmptyString($("#dateStart").val())||isEmptyString($("#dateEnd").val()))
		alert("Please fill all fields");
	else{
		$.ajax({
			type:"POST",
			url:"../order/addOrder.do",
			dataType:"JSON",
			data:{
				"userid":staffid,
				"roomid":choose,
				"householdname":$("#inputName").val(),
				"id":$("#inputId").val(),
				"starttime":$("#dateStart").val(),
				"endtime":$("#dateEnd").val()
			},
			success:function(data){
				if(data.code==0){
					alert("Order added successfully");
					$("#inputRoom").val("");
					$("#inputName").val("");
					$("#inputId").val("");
					$("#dateStart").val("");
					$("#dateEnd").val("");
					$('#chooseRoom').modal('toggle');
					window.location.href="staff_order.html";
				}
			},
			error:function(){
				alert("Error adding order");
			}
		})
	}


}
