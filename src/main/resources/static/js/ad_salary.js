$(document).ready(function(){
	getConfig();
	$("#showConfig").click(function(){
		changeTab();
	});
	$("#alterConfig").click(function(){
		changeTab();
	});
	$("#alterConfigBtn").click(function(){
		alterConfig();
	})
})

var config;


// Check if string is empty. Return 1 if empty, 0 if not.
function isEmptyString(str){
	if(str=='null'||str=='')
		return 1;
	return 0;
}


function getConfig(){
	$.ajax({
		type:"POST",
		url:"../config/getConfig.do",
		dataType:"JSON",
		data:{},
		success:function(data){
			if(data.code=="0"){
				config=data.config;
				var htmlStr="<tr><td>Manager</td><td>"+config.manage+"</td><td>"+config.managesalary+"%</td></tr>"+
				"<tr><td>Employee</td><td>"+config.staff+"</td><td>"+config.staffsalary+"%</td></tr>"+
				"<tr><td>Cleaner</td><td>"+config.cleaner+"</td><td>"+config.cleanerssalary+"%</td></tr>";
				$("#configList").append(htmlStr);
				$("#inputMS").val(config.manage);
				$("#inputSS").val(config.staff);
				$("#inputCS").val(config.cleaner);
				$("#inputM").val(config.managesalary);
				$("#inputS").val(config.staffsalary);
				$("#inputC").val(config.cleanerssalary);
			}
			else{
				alert("Configuration fetch error");
			}

		},
		error:function(){
			alert("An error occurred while fetching configuration")
		}

	});
}

function changeTab(){
	var info=$("#showConfigDiv").css("display");
	var alter=$("#alterConfigDiv").css("display");
	if(info=="block"){
		$("#showConfigDiv").css("display","none");
		$("#alterConfigDiv").fadeIn();
	}
	else{
		$("#alterConfigDiv").css("display","none")
		$("#showConfigDiv").fadeIn();
	}
}

function alterConfig(){
	if(isEmptyString($("#inputMS").val())||isEmptyString($("#inputM").val())||isEmptyString($("#inputSS").val())||isEmptyString($("#inputS").val())||isEmptyString($("#inputCS").val())||isEmptyString($("#inputC").val()))
		alert("Please fill in all fields");
	else{
		$.ajax({
			type:"POST",
			url:"../config/updateConfig.do",
			dataType:"JSON",
			data:{
				"managesalary":$("#inputM").val(),
				"staffsalary":$("#inputS").val(),
				"cleanerssalary":$("#inputC").val(),
				"manage":$("#inputMS").val(),
				"staff":$("#inputSS").val(),
				"cleaner":$("#inputCS").val()
			},
			success:function(data){
				if(data.code=="0"){
					alert("Update successful");

				}
				else{
					alert("Configuration update error");
				}
				window.location.reload();

			},
			error:function(){
				alert("An error occurred while updating configuration")
			}

		});

	}
}
