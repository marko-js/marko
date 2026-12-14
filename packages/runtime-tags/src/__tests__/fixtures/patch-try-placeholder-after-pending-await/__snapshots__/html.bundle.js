// template.marko
const $setup = [[[
	"Tb",
	"a4",
	"",
	"a1"
], ["Pa", "a3"]]];
_shells({
	a2: "a2;D ;<span> </span>",
	a3: "a3;D ;<p> </p>",
	a4: [[[["Pa", "a2"]]], ";b%;<!><!><!>"],
	a: [$setup, ";D%b%;<main><!><!></main>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_b = _write_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_b__closures = /* @__PURE__ */ new Set();
	_html("<main>");
	_await($scope0_id, "a", input.a, (a) => {
		const $scope2_id = _scope_id();
		_html(`<p>${_text_mark($scope2_id, "a", a, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</p>`);
		_scope($scope2_id, {});
	}, 1, 0, 1, 0, $scope0_reason, 0);
	_try($scope0_id, "b", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "a", input.b, (b) => {
			const $scope4_id = _scope_id();
			_html(`<span>${_text_mark($scope4_id, "a", b, _write_guard($scope0_reason, 1), $scope0_reason, 1)}</span>`);
			_scope($scope4_id, {});
		}, 1, 0, 1, 0, $scope0_reason, 1);
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope1_id, "a0", 1);
		$wi__input_b && _subscribe(_unfilled_if($scope0_reason, 1) && $input_b__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), _client_guard($scope0_reason, 1) && "a0", 0);
		$wi__input_b && _resume_branch($scope1_id);
	}, () => {
		_scope_reason();
		_scope_id();
		_html("<i>loading</i>");
	}, void 0, "a1");
	_html("</main>");
	_scope($scope0_id, { g: $wi__input_b && _unfilled_if($scope0_reason, 1) && $input_b__closures });
}, 1);
