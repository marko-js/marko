// template.marko
const $setup = [[[
	"Tb",
	"a9",
	"",
	"a5"
]], ["a6"]];
_shells({
	a8: "a8 a3;D%c%;<p><!>:<!></p>",
	a9: [[[["Pa", "a8"]]], ";b%;<!><!><!>"],
	a: [$setup, "; b%;<button>edit</button><!><!>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 0), $sg__input_label = _server_guard($scope0_reason, 0), $fg__input_label = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $title2__closures = /* @__PURE__ */ new Set();
	const $n__closures = /* @__PURE__ */ new Set();
	const $input_pending__closures = /* @__PURE__ */ new Set();
	$fg__input_label && _patch_write($scope0_id, "xe", input.label, !$sg__input_label);
	const title = _bind_resume(function() {
		return input.label;
	}, "a0", $scope0_id);
	let n = 0;
	_html(`<button>edit</button>${_el_mark($scope0_id, "a")}`);
	_try($scope0_id, "b", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "a", input.pending, () => {
			const $scope2_id = _scope_id();
			_html(`<p>${_text_mark($scope2_id, "a", title(), _write_guard($scope0_reason, 0), $scope0_reason, 0)}:${_text_mark($scope2_id, "b", n, 2)}</p>`);
			_script($scope2_id, "a1", 1, _filled_guard($scope0_reason, 0));
			_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope2_id, "a2", $cg__input_label);
			_subscribe($n__closures, _subscribe(_unfilled_if($scope0_reason, 0) && $title2__closures, _scope($scope2_id, {}), $cg__input_label && "a2"), "a3");
		}, 1, 0, 1, 0, $scope0_reason, 1);
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope1_id, "a4", 1);
		_subscribe(_unfilled_if($scope0_reason, 1) && $input_pending__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), _client_guard($scope0_reason, 1) && "a4", 0);
		_resume_branch($scope1_id);
	}, () => {
		_scope_reason();
		_scope_id();
		_html("waiting");
	}, void 0, "a5");
	_script($scope0_id, "a6");
	_patch_let($scope0_id, "a7", n);
	_scope($scope0_id, {
		e: input.label,
		g: title,
		h: n,
		j: _write_if($scope0_reason, 0) && $title2__closures,
		k: $n__closures,
		i: _write_if($scope0_reason, 1) && _unfilled_if($scope0_reason, 1) && $input_pending__closures
	}) || $fg__input_label && _patch_write($scope0_id, "xg", title, !$sg__input_label);
}, 1);
