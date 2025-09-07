var pageNum=1;
var pageSize=8;
var l;

$(document).ready(function(){
	getroomList();
	$("#pre").on('click',function(){
		getPre();
	});
	$("#next").on('click',function(){
		getNext();
	});

})

// Determine if object/JSON is empty. Empty → return 1, Not empty → return 0
function isEmptyObject(e) {
	var t;
	for (t in e)
		return 0;
	return 1;
}


var list;
function getroomList(){
	$.ajax({
		type:"post",
		url:"../room/getRoom.do",
		dataType:"JSON",
		data:{
			"state":"3",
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
				state="Not Cleaned";
				for(i in list){
					if(list[i].type=="1")
						type="Single Room";
					else if(list[i].type=="2")
						type="Double Room";
					else if(list[i].type=="3")
						type="Queen Room";
					else
						type="Suite"
					btnStr="<input type=\"button\"  class=\"btn btn-success\" data-roomid=\""+list[i].roomid+"\" id=\"setRoom\" value=\"Cleaned\">";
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
			alert("Error occurred while getting room list")
		}
	})
}

function btnOn(){;
	$("input").filter("#setPageBtn").on('click',function( ){
		setPage( );
	});
	$("input").filter("#setRoom").on('click',function(event ){
		setRoom(event);
	});
}

function setRoom(event){
	var roomid=$(event.target).data("roomid");
	$.ajax({
		type:"POST",
		url:"../room/updateRoom.do",
		dataType:"JSON",
		data:{
			"roomid":roomid,
			"state":"1"
		},
		success:function(data){
			if(data.code==0){
				alert("Update successful");
				getroomList();
			}
			else{
				alert("Update failed");
				getroomList();
			}
		},
		error:function(){
			alert("Error occurred while updating info");
		}
	})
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
