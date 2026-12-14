// template.marko
function handler() {
	console.log("native");
}
handler.p = true;
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_html(`<div id=a></div>${_el_mark($scope0_id, "a")}`);
	_script($scope0_id, "a1");
	_scope($scope0_id, {});
}, 1);
