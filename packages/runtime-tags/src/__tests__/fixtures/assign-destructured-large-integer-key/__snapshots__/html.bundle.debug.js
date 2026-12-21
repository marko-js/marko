// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let bar = 0;
	const { "12345678901234567890Change": $2345678901234567890Change, "12345678901234567890": value } = {
		"12345678901234567890": 1,
		"12345678901234567890Change": _resume_scoped(function(v) {
			bar = v;
		}, "__tests__/template.marko/fn/$value#0", $scope0_id)
	};
	_html(`<button>${_escape(value)}:${_text_mark($scope0_id, "#text/2", bar, 2)}</button>${_el_mark($scope0_id, "#button/0")}`);
	_script($scope0_id, "__tests__/template.marko/effect/$2345678901234567890Change#1");
	_scope($scope0_id, {
		bar,
		$2345678901234567890Change
	}, "__tests__/template.marko", 0, {
		bar: "1:5",
		$2345678901234567890Change: "9:20"
	});
}, 1);
