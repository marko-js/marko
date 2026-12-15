// template.marko
function boom(error) {
	throw error;
}
const $setup = [[[
	"Ta",
	"a2",
	"a1"
], [
	"Tb",
	"a5",
	"a4"
]], ["a6"]];
_shells({
	a4: "a4",
	a8: "a8;D ;<em> </em>",
	a1: "a1",
	a5: "a5;D ;<p> </p>",
	a2: [[[["Pa", "a8"]]], ";b%;<!><!><!>"],
	a: [$setup, ";D%b%b D ;<main><!><!><button> </button></main>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_promise = _write_if($scope0_reason, 0), $cg__input_error = _client_guard($scope0_reason, 1), $wg__input_error = _write_guard($scope0_reason, 1), $wi__input_error = _write_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_promise__closures = /* @__PURE__ */ new Set();
	const $input_error__closures = /* @__PURE__ */ new Set();
	let count = 0;
	_html("<main>");
	_try($scope0_id, "a", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "a", input.promise, (v) => {
			const $scope4_id = _scope_id();
			_html(`<em>${_text_mark($scope4_id, "a", v, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</em>`);
			_scope($scope4_id, {});
		}, 1, 0, 1, 0, $scope0_reason, 0);
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "a0", 1);
		$wi__input_promise && _subscribe(_unfilled_if($scope0_reason, 0) && $input_promise__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), _client_guard($scope0_reason, 0) && "a0", 0);
		$wi__input_promise && _resume_branch($scope1_id);
	}, void 0, (err) => {
		_scope_reason();
		const $scope3_id = _scope_id();
		_html(`<b>${_text_mark($scope3_id, "a", err.message, 1, 4, 0)}</b>`);
		_scope($scope3_id, {});
	}, 0, "a1", "a2");
	_try($scope0_id, "b", () => {
		_scope_reason();
		const $scope2_id = _scope_id();
		_html(`<p>${_text_mark($scope2_id, "a", input.error ? boom(input.error) : "ok", $wg__input_error, $scope0_reason, 1)}</p>`);
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope2_id, "a3", $cg__input_error);
		_subscribe(_unfilled_if($scope0_reason, 1) && $input_error__closures, _scope($scope2_id, { _: $wi__input_error && _scope_with_id($scope0_id) }), $cg__input_error && "a3", $wg__input_error);
		$wg__input_error || _resume_branch($scope2_id);
	}, void 0, ({ cause }) => {
		_scope_reason();
		const $scope5_id = _scope_id();
		_html(`<i>${_text_mark($scope5_id, "a", cause.code, 1, 4, 0)}</i>`);
		_scope($scope5_id, {});
	}, 0, "a4", "a5");
	_html(`<button>${_text_mark($scope0_id, "d", count)}</button>${_el_mark($scope0_id, "c")}</main>`);
	_script($scope0_id, "a6");
	_patch_let($scope0_id, "a7", count);
	_scope($scope0_id, {
		i: count,
		j: $wi__input_promise && _unfilled_if($scope0_reason, 0) && $input_promise__closures,
		k: $wi__input_error && _unfilled_if($scope0_reason, 1) && $input_error__closures
	});
}, 1);
