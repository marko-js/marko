// badge.marko
const $template$2 = "<i> </i>";
const $walks$2 = " D l";
const $setup$2 = [[], ["__tests__/badge.marko/effect#0"]];
_shells({ "__tests__/badge.marko": "__tests__/badge.marko !__tests__/badge.marko/effect#0; D ;<i> </i>" });
var badge_default = _template("__tests__/badge.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let on = false;
	_html(`<i>${_text_mark($scope0_id, "#text/1", on ? "on" : "off")}</i>${_el_mark($scope0_id, "#i/0")}`);
	_script($scope0_id, "__tests__/badge.marko/effect#0");
	_patch_let($scope0_id, "__tests__/badge.marko/fill/on#1", on);
	_scope($scope0_id, { on }, "__tests__/badge.marko", 0, { on: "1:6" });
});

// child.marko
const $template$1 = /*@__PURE__*/ ((_w0) => `<button><!>:<!></button>${_w0}`)($template$2);
const $walks$1 = /*@__PURE__*/ ((_w0) => ` D%c%l/${_w0}&`)($walks$2);
const $setup$1 = [
	[],
	["__tests__/child.marko/effect#0"],
	["#childScope/3>", $setup$2]
];
_shells({ "__tests__/child.marko": [$setup$1, `;${((_w0) => ` D%c%l/${_w0}&`)($walks$2)};${((_w0) => `<button><!>:<!></button>${_w0}`)($template$2)}`] });
var child_default = _template("__tests__/child.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let count = 0;
	_html(`<button>${_text_mark($scope0_id, "#text/1", input.label, _write_guard($scope0_reason, 0), $scope0_reason, 0)}:${_text_mark($scope0_id, "#text/2", count, 2)}</button>${_el_mark($scope0_id, "#button/0")}`);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/3", 0);
	badge_default({});
	_patch_child_end();
	_script($scope0_id, "__tests__/child.marko/effect#0");
	_patch_let($scope0_id, "__tests__/child.marko/fill/count#1", count);
	_scope($scope0_id, {
		count,
		"#childScope/3": _existing_scope($childScope)
	}, "__tests__/child.marko", 0, { count: "3:6" });
});

// template.marko
const $template = /*@__PURE__*/ ((_w0, _w1) => `<main><!>${_w0}<!>${_w1}</main>`)($template$1, $template$2);
const $walks = /*@__PURE__*/ ((_w0, _w1) => `D%b/${_w0}&%b/${_w1}&l`)($walks$1, $walks$2);
const $Child_withLoadAssets = withLoadAssets(() => child_default, "__tests__/child.marko", flush, "ready:__tests__/child.marko", [{
	type: "on-click",
	selector: "body"
}]);
const $Badge_withLoadAssets = withLoadAssets(() => badge_default, "__tests__/badge.marko", flush, "ready:__tests__/badge.marko", [{
	type: "on-click",
	selector: "body"
}]);
const $setup = [
	[],
	[],
	["#childScope/1>", $setup$1],
	["#childScope/3>", $setup$2]
];
_shells({ "__tests__/template.marko": [$setup, `;${((_w0, _w1) => `D%b/${_w0}&%b/${_w1}&l`)($walks$1, $walks$2)};${((_w0, _w1) => `<main><!>${_w0}<!>${_w1}</main>`)($template$1, $template$2)}`] });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html("<main>");
	_set_scope_reason(_updates_from($scope0_reason, 0) << 1);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/1", 0);
	$Child_withLoadAssets({ label: input.label });
	_patch_child_end();
	const $childScope2 = _peek_scope_id($scope0_id, "#childScope/3", 1);
	$Badge_withLoadAssets({});
	_patch_child_end();
	_html("</main>");
	_scope($scope0_id, {
		"#childScope/1": _existing_scope($childScope),
		"#childScope/3": _existing_scope($childScope2)
	}, "__tests__/template.marko", 0);
}, 1);
