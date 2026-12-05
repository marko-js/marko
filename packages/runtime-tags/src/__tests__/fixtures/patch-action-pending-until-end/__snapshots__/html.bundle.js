// template.marko
const $setup = [[[
	"Tc",
	"a6",
	"",
	"a2"
]], ["a3"]];
_shells({
	a4: "a4;D ;<b> </b>",
	a5: "a5;D ;<b> </b>",
	a6: [[[["Pa", "a4"]]], ";b%;<!><!><!>"],
	a: [$setup, "; D l%;<a href=/next> </a><!><!>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_wait = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_wait__closures = /* @__PURE__ */ new Set();
	let [go, pending] = _action($scope0_id, "a0");
	_html(`<a href=/next>${_text_mark($scope0_id, "b", pending ? "going" : "idle")}</a>${_el_mark($scope0_id, "a")}`);
	_try($scope0_id, "c", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "a", input.wait, (x) => {
			const $scope3_id = _scope_id();
			_html(`<b>${_text_mark($scope3_id, "a", x, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</b>`);
			_scope($scope3_id, {});
		}, 1, 2, 1, 0, $scope0_reason, 0);
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "a1", 1);
		$wi__input_wait && _subscribe(_unfilled_if($scope0_reason, 0) && $input_wait__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), _client_guard($scope0_reason, 0) && "a1", 0);
		$wi__input_wait && _resume_branch($scope1_id);
	}, () => {
		_scope_reason();
		_scope_id();
		_html("<i>loading</i>");
	}, void 0, "a2");
	_script($scope0_id, "a3");
	_scope($scope0_id, {
		h: go,
		j: $wi__input_wait && _unfilled_if($scope0_reason, 0) && $input_wait__closures
	});
}, 1);
