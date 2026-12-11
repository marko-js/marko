// tags/child.marko
_shells({ b: "b;D ;<i> </i>" });
var child_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<i>${_text_mark($scope0_id, "a", input.label, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</i>`);
	_scope($scope0_id, {});
});

// tags/pick.marko
const $template = "<!><!><p> </p>";
const $walks = "b%bD l";
const $Child_withLoadAssets = withLoadAssets(() => child_default, "b", flush, "_b");
const $setup$1 = [[[
	"Pa",
	"c3",
	"1"
]]];
_shells({
	c3: "c3;b%b%;<!><!><!><!>",
	c: [$setup$1, ";b%bD ;<!><!><p> </p>"]
});
var pick_default = _template("c", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_promise__OR__input_label = _write_guard($scope0_reason, 0), $wi__input_label = _write_if($scope0_reason, 2), $sg__input_promise = _server_guard($scope0_reason, 1), $cg__input_label = _client_guard($scope0_reason, 2), $ui__input_promise__OR__input_label2 = _unfilled_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_label__closures = /* @__PURE__ */ new Set();
	_await($scope0_id, "a", input.promise, (x) => {
		const $scope1_id = _scope_id(), $cr__input_promise__OR__input_label = _client_renders($scope0_reason, 0), $ui__input_label = _unfilled_if($scope0_reason, 2), $ui__input_promise__OR__input_label = _unfilled_if($scope0_reason, 0), $fg__input_promise = _filled_guard($scope0_reason, 1), $fg__input_label = _filled_guard($scope0_reason, 2);
		$fg__input_promise && $ui__input_label && _patch_write($scope1_id, "xd", x, !$sg__input_promise);
		_dynamic_tag($scope1_id, "a", $cr__input_promise__OR__input_label ? 0 : x ? "b" : $Child_withLoadAssets, { label: input.label }, 1, 0, 0, $wg__input_promise__OR__input_label, $scope0_reason, 0);
		const Tag = x ? "u" : $Child_withLoadAssets;
		$fg__input_promise && $ui__input_label && _patch_write($scope1_id, "xf", Tag, !$sg__input_promise);
		_dynamic_tag($scope1_id, "b", $cr__input_promise__OR__input_label ? 0 : Tag, { label: input.label }, 9, 0, 0, $wg__input_promise__OR__input_label, $scope0_reason, 0);
		_unfilled_if($scope0_reason, 2) && $cg__input_label && _patch_subscribe($scope1_id, "c0");
		_patch_render($scope1_id, "c1", (($fg__input_label ? " ^f" : "") + ($fg__input_promise ? " d" : "")).slice(1), $scope0_reason, 0);
		_patch_render($scope1_id, "c2", (($fg__input_label ? " ^f" : "") + ($fg__input_promise ? " f" : "")).slice(1), $scope0_reason, 0);
		_write_if($scope0_reason, 0) && _subscribe($ui__input_label && $input_label__closures, _scope($scope1_id, {
			d: $wi__input_label && $ui__input_promise__OR__input_label && x,
			f: $wi__input_label && $ui__input_promise__OR__input_label && Tag
		}), $cg__input_label && "c0", $wg__input_promise__OR__input_label);
	}, 1, 0, 1, 1, $scope0_reason, 1, 1);
	_html(`<p>${_text_mark($scope0_id, "b", input.label, _write_guard($scope0_reason, 2), $scope0_reason, 2)}</p>`);
	_scope($scope0_id, {
		f: _write_if($scope0_reason, 1) && $ui__input_promise__OR__input_label2 && input.label,
		g: $wi__input_label && $ui__input_promise__OR__input_label2 && $input_label__closures
	}) || _filled_guard($scope0_reason, 2) && _unfilled_if($scope0_reason, 1) && _patch_write($scope0_id, "xf", input.label, !_server_guard($scope0_reason, 2));
});

// template.marko
const $setup = [
	[],
	["a0"],
	["b>", $setup$1]
];
_shells({ a: [$setup, `;${((_w0) => ` b/${_w0}&`)($walks)};${((_w0) => `<button class=swap>swap</button>${_w0}`)($template)}`] });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let p = input.promise;
	_html(`<button class=swap>swap</button>${_el_mark($scope0_id, "a")}`);
	_set_scope_reason(14 | _updates_from($scope0_reason, 1) << 5);
	const $childScope = _peek_scope_id($scope0_id, "b", 0);
	pick_default({
		promise: p,
		label: input.label
	});
	_patch_child_end();
	_script($scope0_id, "a0");
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "a1", p);
	_scope($scope0_id, { b: _existing_scope($childScope) });
}, 1);
