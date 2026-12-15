// template.marko
const $setup = [[[
	"Ta",
	"a9",
	"",
	"a5"
]], ["a6"]];
_shells({
	a8: "a8;D ;<b> </b>",
	a1: "a1",
	a2: [[[["Pa", "a8"]]], ";b%;<!><!><!>"],
	a9: [[[[
		"Ta",
		"a2",
		"a1"
	], "a4"]], ";D%b%;<div><!><!></div>"],
	a: [$setup, ";D%b ;<main><!><button>x</button></main>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_a = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_a__closures = /* @__PURE__ */ new Set();
	const $pending__closures = /* @__PURE__ */ new Set();
	let pending = null;
	_html("<main>");
	_try($scope0_id, "a", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_html("<div>");
		_try($scope1_id, "a", () => {
			_scope_reason();
			const $scope2_id = _scope_id();
			_await($scope2_id, "a", input.a, (a) => {
				const $scope6_id = _scope_id();
				_html(`<b>${_text_mark($scope6_id, "a", a, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</b>`);
				_scope($scope6_id, {});
			}, 1, 0, 1, 0, $scope0_reason, 0);
			_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope2_id, "a0", 1);
			$wi__input_a && _subscribe(_unfilled_if($scope0_reason, 0) && $input_a__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }), _client_guard($scope0_reason, 0) && "a0", 0);
			$wi__input_a && _resume_branch($scope2_id);
		}, void 0, (e) => {
			_scope_reason();
			const $scope5_id = _scope_id();
			_html(`<s>${_text_mark($scope5_id, "a", e.message, 1, 4, 0)}</s>`);
			_scope($scope5_id, {});
		}, 0, "a1", "a2");
		_if(() => {}, $scope1_id, "b");
		_html("</div>");
		_subscribe($pending__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), "a4");
	}, () => {
		_scope_reason();
		_scope_id();
		_html("<i>loading</i>");
	}, void 0, "a5");
	_html(`<button>x</button>${_el_mark($scope0_id, "b")}</main>`);
	_script($scope0_id, "a6");
	_patch_let($scope0_id, "a7", pending);
	_scope($scope0_id, {
		g: $wi__input_a && _unfilled_if($scope0_reason, 0) && $input_a__closures,
		h: $pending__closures
	});
}, 1);
