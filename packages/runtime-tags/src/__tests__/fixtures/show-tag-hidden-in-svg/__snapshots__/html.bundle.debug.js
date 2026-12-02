// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let show = false;
	_html(`<button>toggle</button>${_el_mark($scope0_id, "#button/0")}<svg><rect></rect>`);
	_show_start(show, 0);
	_html("<circle r=1></circle>");
	_show_end($scope0_id, "#text/1", show, 1, 0, 0, 1);
	_html("</svg>");
	_script($scope0_id, "__tests__/template.marko_0");
	_scope($scope0_id, { show }, "__tests__/template.marko", 0, { show: "1:6" });
}, 1);
