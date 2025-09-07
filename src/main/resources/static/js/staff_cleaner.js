var pageNum=1;
var pageSize=8;
var l;

$(document).ready(function(){
	getStaffList();
	$("#pre").on('click',function(){
		getPre();
	});
	$("#next").on('click',function(){
		getNext();
	});
	$("#addUserBtn").on('click',function(){
		addUser();
	})

})

// Check if object/JSON is empty → return 1 if empty, 0 if not
function isEmptyObject(e) {
	var t;
	for (t in e)
		return 0;
	return 1;
}

// Check if string is empty → return 1 if empty, 0 if not
function isEmptyString(str){
	if(str=='null'||str=='')
		return 1;
	return 0;
}


var list;
function getStaffList(){
	$.ajax({
		type:"post",
		url:"../user/getUserByPower.do",
		dataType:"JSON",
		data:{
			"pageNum":pageNum,
			"pageSize":pageSize,
			"power":"3"
		},
		success:function(data){
			if(data.code){
				if(isEmptyObject(data.List)&&pageNum>0){
					pageNum=pageNum-1;
					getStaffList();
				}
				else{
					var power=" ";
					var htmlStr=" ";
					var btnStr=" ";
					list=data.List;
					l=0;
					$("#pre").css("display","block");
					$("#next").css("display","block");
					$("#staffList").empty();
					$("#staffList").append("<tr><th>Account</th><th>Employee ID</th><th>Name</th><th>Age</th><th>Position</th><th>Contact Info</th><th>Actions</th></tr>")
					for(i in list){
						btnStr="<input type=\"button\" id=\"delUser\" data-userid=\""+list[i].userid+"\" class=\"btn btn-danger\" value=\"Delete\"/>"
						htmlStr="<tr data-userid=\""+list[i].userid+"\"><td>"+list[i].useraccount+"</td><td>"+list[i].idnumber+"</td><td>"+list[i].username+"</td><td>"+list[i].age+"</td><td>"+"Cleaner"+"</td><td>"+list[i].phonenumber+"</td><td>"+btnStr+"</td></tr>";
						$("#staffList").append(htmlStr);
						l++;
					}
					if(pageNum=="1") $("#pre").css("display","none");
					if(pageSize>l) $("#next").css("display","none");
					btnOn();
				}
			}
			else{
				alert("Failed to fetch staff list");
				var power=" ";
				var htmlStr=" ";
				var btnStr=" ";
				list=data.List;
				l=0;
				$("#pre").css("display","block");
				$("#next").css("display","block");
				$("#staffList").empty();
				$("#staffList").append("<tr><th>Account</th><th>Employee ID</th><th>Name</th><th>Age</th><th>Position</th><th>Contact Info</th><th>Actions</th></tr>")
				for(i in list){
					btnStr="<input type=\"button\" id=\"delUser\" data-userid=\""+list[i].userid+"\" class=\"btn btn-danger\" value=\"Delete\"/>"
					htmlStr="<tr data-userid=\""+list[i].userid+"\"><td>"+list[i].useraccount+"</td><td>"+list[i].idnumber+"</td><td>"+list[i].username+"</td><td>"+list[i].age+"</td><td>"+"Cleaner"+"</td><td>"+list[i].phonenumber+"</td><td>"+btnStr+"</td></tr>";
					$("#staffList").append(htmlStr);
					l++;
				}
				if(pageNum=="1") $("#pre").css("display","none");
				if(pageSize>l) $("#next").css("display","none");
				btnOn();
			}


		},
		error:function(){
			alert("Error fetching staff list")
		}
	})
}

function btnOn(){
	$("input").filter("#delUser").on('click',function(event){
		delUser(event);
	});
	$("input").filter("#setPageBtn").on('click',function( ){
		setPage( );
	})
}

function getPre(){
	pageNum=pageNum-1;
	getStaffList();
}

function getNext(){
	pageNum=pageNum+1;
	getStaffList();
}


function setPage(){

	if($("#inputPage").val()<0 || $("#inputPage").val()==0)
		alert("Please enter a valid page number");
	else{
		pageNum=$("#inputPage").val();
		getStaffList();
	}

}


function delUser(event){
	var userid=$(event.target).data("userid");
	$.ajax({
		type:"POST",
		url:"../user/delUser.do",
		dataType:"JSON",
		data:{
			"userid":userid
		},
		success:function(data){
				if(data.code==0){
					alert("Deleted successfully");
				if(l==1)
					pageNum=pageNum-1;
				getStaffList();
			}
			else
				alert("Delete failed")
		},
		error:function(){
			alert("Error while deleting");
		}
	})

}

function addUser(){
	if(isEmptyString($("#inputAccount").val())||isEmptyString($("#inputPwd").val()))
		alert("Please fill in all fields");
	else{
		$.ajax({
			type:"POST",
			url:"../user/addUser.do",
			dataType:"JSON",
			data:{
				"useraccount":$("#inputAccount").val(),
				"password":$("#inputPwd").val(),
				"power":"3"
			},
			success:function(data){
				if(data.code==0){
					alert("Added successfully");
					$('#addUser').modal('toggle');
					$("#inputAccount").val("");
					$("#inputPwd").val("")
					getStaffList();
				}
				else
					alert("Add failed")
			},
			error:function(){
				alert("Error adding user");
			}
		})
	}
	
}
