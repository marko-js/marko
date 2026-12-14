// template.marko
const $setup = [[[
	"Ta",
	"a4",
	"a3",
	"a2"
]]];
_shells({
	a7: "a7;D ;<p> </p>",
	a3: "a3",
	a4: [[[["Pa", "a7"]]], ";b%;<!><!><!>"],
	a: [$setup, ";b%;<!><!><!>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_promise = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_promise__closures = /* @__PURE__ */ new Set();
	const filters = $global().data.filters;
	_try($scope0_id, "a", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "a", input.promise, (v) => {
			const $scope4_id = _scope_id();
			_html(`<p>${_text_mark($scope4_id, "a", v, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</p>`);
			_scope($scope4_id, {});
		}, 1, 0, 1, 0, $scope0_reason, 0);
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "a1", 1);
		$wi__input_promise && _subscribe(_unfilled_if($scope0_reason, 0) && $input_promise__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), _client_guard($scope0_reason, 0) && "a1", 0);
		$wi__input_promise && _resume_branch($scope1_id);
	}, () => {
		_scope_reason();
		_scope_id();
		_html("<i>wait</i>");
	}, () => {
		_scope_reason();
		const $scope2_id = _scope_id();
		_html(`<div><button>${_text_mark($scope2_id, "a", filters.label, 1, 4, 0)}</button></div>`);
		_unfilled_if() && _patch_subscribe($scope2_id, "a0", 0, 1);
		_scope($scope2_id, { _: _scope_with_id($scope0_id) });
	}, "a2", "a3", "a4");
	_fill_global_subscribe("a5", $scope0_id);
	_scope($scope0_id, {
		f: filters?.label,
		g: $wi__input_promise && _unfilled_if($scope0_reason, 0) && $input_promise__closures
	}) || _patch_write($scope0_id, "xf", filters?.label) && _patch_subscribers($scope0_id, "a6", "f");
}, 1);
