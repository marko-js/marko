// template.marko
function handler() {
	console.log("native");
}
handler.p = true;
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_html(`<div id=a></div>${_el_mark($scope0_id, "#div/0")}`);
	_script($scope0_id, "__tests__/template.marko_0");
	_scope($scope0_id, {}, "__tests__/template.marko", 0);
}, 1);
