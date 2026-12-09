// template.marko
const $setup = [[[
	"Ta",
	"a13",
	"",
	"a6"
]], ["a7"]];
_shells({
	a13: "a13 a5;b%;<!><!><!>",
	a: [$setup, ";b%b b b ;<!><!><button id=toggle>toggle</button><button id=pend>pend</button><button id=settle>settle</button>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_title = _client_guard($scope0_reason, 0), $sg__input_title = _server_guard($scope0_reason, 0), $fg__input_title = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $p__closures = /* @__PURE__ */ new Set();
	const $input_title__closures = /* @__PURE__ */ new Set();
	$fg__input_title && _patch_write($scope0_id, "xg", input.title, !$sg__input_title);
	let upper = false;
	let p = null;
	let resolve = void 0;
	const up = _bind_resume(() => "U" + input.title, "a0", $scope0_id);
	const low = _bind_resume(() => "l" + input.title, "a1", $scope0_id);
	const pick = low;
	_try($scope0_id, "a", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_if(() => {}, $scope1_id, "a");
		_script($scope1_id, "a3", 1, _filled_guard($scope0_reason, 0));
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "a4", $cg__input_title);
		_subscribe($p__closures, _subscribe(_unfilled_if($scope0_reason, 0) && $input_title__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), $cg__input_title && "a4"), "a5");
	}, () => {
		_scope_reason();
		_scope_id();
		_html("<i>loading</i>");
	}, void 0, "a6");
	_html(`<button id=toggle>toggle</button>${_el_mark($scope0_id, "b")}<button id=pend>pend</button>${_el_mark($scope0_id, "c")}<button id=settle>settle</button>${_el_mark($scope0_id, "d")}`);
	_script($scope0_id, "a7");
	_script($scope0_id, "a8");
	_patch_render($scope0_id, "a9", (($fg__input_title ? " k" : "") + ($fg__input_title ? " l" : "")).slice(1));
	_patch_let($scope0_id, "a10", upper);
	_patch_let($scope0_id, "a11", p);
	_patch_let($scope0_id, "a12", resolve);
	_scope($scope0_id, {
		g: input.title,
		h: upper,
		j: resolve,
		k: up,
		l: low,
		n: pick,
		p: $p__closures,
		o: _write_if($scope0_reason, 0) && $input_title__closures
	}) || ($fg__input_title && _patch_write($scope0_id, "xk", up, !$sg__input_title), $fg__input_title && _patch_write($scope0_id, "xl", low, !$sg__input_title));
}, 1);
