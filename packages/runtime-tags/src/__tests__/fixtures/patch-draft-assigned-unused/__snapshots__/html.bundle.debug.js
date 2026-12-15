// template.marko
const $template = "<p> </p>";
const $walks = "D l";
const $setup = [[]];
_shells({ "__tests__/template.marko": "__tests__/template.marko !;D ;<p> </p>" });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let d = input.x;
	_html(`<p>${_text_mark($scope0_id, "#text/0", d)}</p>`);
	_patch_let($scope0_id, "__tests__/template.marko_0_d#4/fill", d, 1, $scope0_reason, 0);
	_scope($scope0_id, {}, "__tests__/template.marko", 0);
}, 1);
