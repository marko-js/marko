// template.marko
const $setup = [[[
	"Ta",
	"a2",
	"a1"
]], ["a3"]];
_shells({
	a5: "a5;D ;<em> </em>",
	a2: [[[["Pa", "a5"]]], ";b%;<!><!><!>"],
	a: [$setup, ";D%b D ;<main><!><button> </button></main>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_promise = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_promise__closures = /* @__PURE__ */ new Set();
	let n = 0;
	_html("<main>");
	_try($scope0_id, "a", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "a", input.promise, (value) => {
			const $scope2_id = _scope_id();
			_html(`<em>${_text_mark($scope2_id, "a", value, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</em>`);
			_scope($scope2_id, {});
		}, 1, 0, 1, 0, $scope0_reason, 0);
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "a0", 1);
		$wi__input_promise && _subscribe(_unfilled_if($scope0_reason, 0) && $input_promise__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), _client_guard($scope0_reason, 0) && "a0", 0);
		$wi__input_promise && _resume_branch($scope1_id);
	}, void 0, () => {}, 0, "a1", "a2");
	_html(`<button>${_text_mark($scope0_id, "c", n)}</button>${_el_mark($scope0_id, "b")}</main>`);
	_script($scope0_id, "a3");
	_patch_let($scope0_id, "a4", n);
	_scope($scope0_id, {
		g: n,
		h: $wi__input_promise && _unfilled_if($scope0_reason, 0) && $input_promise__closures
	});
}, 1);
