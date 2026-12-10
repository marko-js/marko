// badge.marko
const $template$1 = "<i> </i>";
const $walks$1 = " D l";
const $setup$2 = [[], ["a0"]];
_shells({ a: "a !a0; D ;<i> </i>" });
var badge_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let on = false;
	_html(`<i>${_text_mark($scope0_id, "b", "off")}</i>${_el_mark($scope0_id, "a")}`);
	_script($scope0_id, "a0");
	_patch_let($scope0_id, "a1", on);
	_scope($scope0_id, { c: on });
});

// child.marko
const $template = /*@__PURE__*/ ((_w0) => `<button><!>:<!></button>${_w0}`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => ` D%c%l/${_w0}&`)($walks$1);
const $setup$1 = [
	[],
	["b0"],
	["d>", $setup$2]
];
_shells({ b: [$setup$1, `;${((_w0) => ` D%c%l/${_w0}&`)($walks$1)};${((_w0) => `<button><!>:<!></button>${_w0}`)($template$1)}`] });
var child_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let count = 0;
	_html(`<button>${_text_mark($scope0_id, "b", input.label, _write_guard($scope0_reason, 0), $scope0_reason, 0)}:${_text_mark($scope0_id, "c", count, 2)}</button>${_el_mark($scope0_id, "a")}`);
	const $childScope = _peek_scope_id($scope0_id, "d", 0);
	badge_default({});
	_patch_child_end();
	_script($scope0_id, "b0");
	_patch_let($scope0_id, "b1", count);
	_scope($scope0_id, {
		h: count,
		d: _existing_scope($childScope)
	});
});

// template.marko
const $Child_withLoadAssets = withLoadAssets(() => child_default, "b", flush, "_b", [{
	type: "on-click",
	selector: "body"
}]);
const $Badge_withLoadAssets = withLoadAssets(() => badge_default, "a", flush, "_a", [{
	type: "on-click",
	selector: "body"
}]);
const $setup = [
	[],
	[],
	["b>", $setup$1],
	["d>", $setup$2]
];
_shells({ c: [$setup, `;${((_w0, _w1) => `D%b/${_w0}&%b/${_w1}&l`)($walks, $walks$1)};${((_w0, _w1) => `<main><!>${_w0}<!>${_w1}</main>`)($template, $template$1)}`] });
var template_default = _template("c", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html("<main>");
	_set_scope_reason(_updates_from($scope0_reason, 0) << 1);
	const $childScope = _peek_scope_id($scope0_id, "b", 0);
	$Child_withLoadAssets({ label: input.label });
	_patch_child_end();
	const $childScope2 = _peek_scope_id($scope0_id, "d", 1);
	$Badge_withLoadAssets({});
	_patch_child_end();
	_html("</main>");
	_scope($scope0_id, {
		b: _existing_scope($childScope),
		d: _existing_scope($childScope2)
	});
}, 1);
