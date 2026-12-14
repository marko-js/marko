// template.marko
const $setup = [[[
	"Ta",
	"a3",
	"a2"
]], ["a5"]];
_shells({
	a8: "a8;D ;<em> </em>",
	a2: "a2",
	a3: [[[["Pa", "a8"]]], ";b%;<!><!><!>"],
	a: [$setup, ";D%b D ;<main><!><button> </button></main>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_promise = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_promise__closures = /* @__PURE__ */ new Set();
	const tag = `${$global().brand}!`;
	let n = 0;
	_html("<main>");
	_try($scope0_id, "a", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "a", input.promise, (value) => {
			const $scope3_id = _scope_id();
			_html(`<em>${_text_mark($scope3_id, "a", value, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</em>`);
			_scope($scope3_id, {});
		}, 1, 0, 1, 0, $scope0_reason, 0);
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "a1", 1);
		$wi__input_promise && _subscribe(_unfilled_if($scope0_reason, 0) && $input_promise__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), _client_guard($scope0_reason, 0) && "a1", 0);
		$wi__input_promise && _resume_branch($scope1_id);
	}, void 0, () => {
		_scope_reason();
		const $scope2_id = _scope_id();
		_html(`<p>${_text_mark($scope2_id, "a", tag, 1, 4, 0)}</p>`);
		_unfilled_if() && _patch_subscribe($scope2_id, "a0", 0, 1);
		_scope($scope2_id, { _: _scope_with_id($scope0_id) });
	}, 0, "a2", "a3");
	_html(`<button>${_text_mark($scope0_id, "c", n)}</button>${_el_mark($scope0_id, "b")}</main>`);
	_fill_global_subscribe("a4", $scope0_id);
	_script($scope0_id, "a5");
	_patch_let($scope0_id, "a7", n);
	_scope($scope0_id, {
		g: tag,
		h: n,
		i: $wi__input_promise && _unfilled_if($scope0_reason, 0) && $input_promise__closures
	}) || _patch_write($scope0_id, "xg", tag) && _patch_subscribers($scope0_id, "a6", "g");
}, 1);
