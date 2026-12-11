// template.marko
const $setup = [[[
	"Tc",
	"a8",
	"",
	"a4"
]], ["a5"]];
_shells({
	a7: "a7 a2;D ;<div id=done> </div>",
	a8: [[[[
		"Pa",
		"a7",
		"1"
	]]], ";b%;<!><!><!>"],
	a: [$setup, "; D l%;<button> </button><!><!>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_label__closures = /* @__PURE__ */ new Set();
	const $n__closures = /* @__PURE__ */ new Set();
	const $input_promise__closures = /* @__PURE__ */ new Set();
	let n = 0;
	_html(`<button>${_text_mark($scope0_id, "b", n)}</button>${_el_mark($scope0_id, "a")}`);
	_try($scope0_id, "c", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "a", input.promise, (v) => {
			const $scope2_id = _scope_id();
			_html(`<div id=done>${_text_mark($scope2_id, "a", input.label + n)}</div>`);
			_unfilled_if($scope0_reason, 1) && $cg__input_label && _patch_subscribe($scope2_id, "a0");
			_patch_render($scope2_id, "a1", _filled_guard($scope0_reason, 1) && "^^g");
			_subscribe($n__closures, _subscribe(_unfilled_if($scope0_reason, 1) && $input_label__closures, _scope($scope2_id, {}), $cg__input_label && "a0"), "a2");
		}, 1, 0, 1, 0, $scope0_reason, 0, 1);
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "a3", 1);
		_subscribe(_unfilled_if($scope0_reason, 0) && $input_promise__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), _client_guard($scope0_reason, 0) && "a3", 0);
		_resume_branch($scope1_id);
	}, () => {
		_scope_reason();
		_scope_id();
		_html("<em>loading</em>");
	}, void 0, "a4");
	_script($scope0_id, "a5");
	_patch_let($scope0_id, "a6", n);
	_scope($scope0_id, {
		g: input.label,
		h: n,
		j: _write_if($scope0_reason, 1) && $input_label__closures,
		k: $n__closures,
		i: _write_if($scope0_reason, 0) && _unfilled_if($scope0_reason, 0) && $input_promise__closures
	}) || _filled_guard($scope0_reason, 1) && _patch_write($scope0_id, "xg", input.label, !_server_guard($scope0_reason, 1));
}, 1);
