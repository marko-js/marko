// tags/child.marko
const $template$2 = "<i> </i>";
const $walks$2 = "D l";
const $setup$2 = [[]];
_shells({ "__tests__/tags/child.marko": "__tests__/tags/child.marko;D ;<i> </i>" });
var child_default = _template("__tests__/tags/child.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<i>${_text_mark($scope0_id, "#text/0", input.label, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</i>`);
	_scope($scope0_id, {}, "__tests__/tags/child.marko", 0);
});

// tags/pick.marko
const $template$1 = "<!><!><p> </p>";
const $walks$1 = "b%bD l";
const $Child_withLoadAssets = withLoadAssets(() => child_default, "__tests__/tags/child.marko", flush, "ready:__tests__/tags/child.marko");
const $setup$1 = [[[
	"PatchAwaitBody:#text/0",
	"__tests__/tags/pick.marko_1*content",
	"1"
]]];
_shells({
	"__tests__/tags/pick.marko_1*content": "__tests__/tags/pick.marko_1*content;b%b%;<!><!><!><!>",
	"__tests__/tags/pick.marko": [$setup$1, ";b%bD ;<!><!><p> </p>"]
});
var pick_default = _template("__tests__/tags/pick.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_promise__OR__input_label = _write_guard($scope0_reason, 0), $wi__input_label = _write_if($scope0_reason, 2), $sg__input_promise = _server_guard($scope0_reason, 1), $cg__input_label = _client_guard($scope0_reason, 2), $ui__input_promise__OR__input_label2 = _unfilled_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_label__closures = new Set();
	_await($scope0_id, "#text/0", input.promise, (x) => {
		const $scope1_id = _scope_id(), $cr__input_promise__OR__input_label = _client_renders($scope0_reason, 0), $ui__input_label = _unfilled_if($scope0_reason, 2), $ui__input_promise__OR__input_label = _unfilled_if($scope0_reason, 0), $fg__input_promise = _filled_guard($scope0_reason, 1), $fg__input_label = _filled_guard($scope0_reason, 2);
		$fg__input_promise && $ui__input_label && _patch_write($scope1_id, "PatchMarkedWrite:x", x, !$sg__input_promise);
		_dynamic_tag($scope1_id, "#text/0", $cr__input_promise__OR__input_label ? 0 : x ? "b" : $Child_withLoadAssets, { label: input.label }, 1, 0, 0, $wg__input_promise__OR__input_label, $scope0_reason, 0);
		const Tag = x ? "u" : $Child_withLoadAssets;
		$fg__input_promise && $ui__input_label && _patch_write($scope1_id, "PatchMarkedWrite:Tag", Tag, !$sg__input_promise);
		_dynamic_tag($scope1_id, "#text/1", $cr__input_promise__OR__input_label ? 0 : Tag, { label: input.label }, 9, 0, 0, $wg__input_promise__OR__input_label, $scope0_reason, 0);
		_unfilled_if($scope0_reason, 2) && $cg__input_label && _patch_subscribe($scope1_id, "__tests__/tags/pick.marko_1_input_label#0:5/subscribe");
		_patch_render($scope1_id, "__tests__/tags/pick.marko_1_input_label#0:5_x#3/setup", (($fg__input_label ? " ^input_label" : "") + ($fg__input_promise ? " x" : "")).slice(1), $scope0_reason, 0);
		_patch_render($scope1_id, "__tests__/tags/pick.marko_1_input_label#0:5_Tag#5/setup", (($fg__input_label ? " ^input_label" : "") + ($fg__input_promise ? " Tag" : "")).slice(1), $scope0_reason, 0);
		_write_if($scope0_reason, 0) && _subscribe($ui__input_label && $input_label__closures, _scope($scope1_id, {
			x: $wi__input_label && $ui__input_promise__OR__input_label && x,
			Tag: $wi__input_label && $ui__input_promise__OR__input_label && Tag
		}, "__tests__/tags/pick.marko", "3:2", {
			x: "3:8",
			Tag: "5:10"
		}), $cg__input_label && "__tests__/tags/pick.marko_1_input_label#0:5/subscribe", $wg__input_promise__OR__input_label);
	}, 1, 0, 1, 1, $scope0_reason, 1, 1);
	_html(`<p>${_text_mark($scope0_id, "#text/1", input.label, _write_guard($scope0_reason, 2), $scope0_reason, 2)}</p>`);
	_scope($scope0_id, {
		input_label: _write_if($scope0_reason, 1) && $ui__input_promise__OR__input_label2 && input.label,
		"ClosureScopes:input_label/6": $wi__input_label && $ui__input_promise__OR__input_label2 && $input_label__closures
	}, "__tests__/tags/pick.marko", 0, { input_label: ["input.label"] }) || _filled_guard($scope0_reason, 2) && _unfilled_if($scope0_reason, 1) && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label, !_server_guard($scope0_reason, 2));
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<button class=swap>swap</button>${_w0}`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => ` b/${_w0}&`)($walks$1);
const $setup = [
	[],
	["__tests__/template.marko_0"],
	["#childScope/1>", $setup$1]
];
_shells({ "__tests__/template.marko": [$setup, `;${((_w0) => ` b/${_w0}&`)($walks$1)};${((_w0) => `<button class=swap>swap</button>${_w0}`)($template$1)}`] });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let p = input.promise;
	_html(`<button class=swap>swap</button>${_el_mark($scope0_id, "#button/0")}`);
	_set_scope_reason(14 | _updates_from($scope0_reason, 1) << 5);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/1", 0);
	pick_default({
		promise: p,
		label: input.label
	});
	_patch_child_end();
	_script($scope0_id, "__tests__/template.marko_0");
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "__tests__/template.marko_0_p#6/fill", p);
	_scope($scope0_id, { "#childScope/1": _existing_scope($childScope) }, "__tests__/template.marko", 0);
}, 1);
