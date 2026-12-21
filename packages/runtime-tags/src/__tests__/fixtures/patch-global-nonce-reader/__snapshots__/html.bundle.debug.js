// template.marko
const $template = "<p> </p><div></div>";
const $walks = "D l b";
const $setup = [[], ["__tests__/template.marko/effect#0"]];
_shells({ "__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#0;D l ;<p> </p><div></div>" });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	const $global$1 = $global();
	_html(`<p>${_text_mark($scope0_id, "#text/0", $global$1.x, 1, 4, 0)}</p><div></div>${_el_mark($scope0_id, "#div/1")}`);
	_fill_global_subscribe("__tests__/template.marko/global/$global_x#1", $scope0_id);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_scope($scope0_id, {}, "__tests__/template.marko", 0);
}, 1);
