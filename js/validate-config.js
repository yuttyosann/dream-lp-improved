// 体験お申し込みフォームのバリデーション用js
$(function () {
	//フォーム指定
	$('form').validate({

		rules: {
			入力者の方のお名前: {
				required: true
			},
			お子様のお名前: {
				required: true
			},
			お子様の学年: {
				required: true
			},
			お電話番号: {
				required: true
			},
			メールアドレス: {
				required: true,
				email: true
			},
			ご住所: {
				required: true,
			},
//			個人情報の取り扱い: {
//				required: true
//			},
		},

		messages: {
			入力者の方のお名前: {
				required: '※入力者の方のお名前を入力してください'
			},
			お子様のお名前: {
				required: '※お子様のお名前を入力してください'
			},
			お子様の学年: {
				required: '※お子様の学年を選択してください'
			},
			お電話番号: {
				required: '※お電話番号を入力してください'
			},
			メールアドレス: {
				required: '※メールアドレスを入力してください',
				email: '※正しいメールアドレスの形式で入力して下さい',
			},
			ご住所: {
				required: '※ご住所を選択してください'
			},
//			個人情報の取り扱い: {
//				required: '※次に進むにはこのチェックボックスをオンにしてください'
//			},
		},
		errorPlacement: function (error, element) {
			switch (element.attr("name")) {
				case "入力者の方のお名前":
					error.appendTo($('#name_error'));
					break;
				case "お子様のお名前":
					error.appendTo($('#child-name_error'));
					break;
				case "お子様の学年":
					error.appendTo($('#grade_error'));
					break;
				case "お電話番号":
					error.appendTo($('#tel_error'));
					break;
				case "メールアドレス":
					error.appendTo($('#mail_error'));
					break;
				case "ご住所":
					error.appendTo($('#address_error'));
					break;
					
//				case "個人情報の取り扱い":
//					error.appendTo($('#personal_error'));
//					break;
					
				default:
					error.insertAfter(element);
			}
		}
		//	errorPlacement: function (error, element) {
		//		error.appendTo($('p')); //p要素を指定
		//   }  
	});
});
