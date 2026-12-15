// tags/kid.marko
const $template = "<!><!><!>";
const $setup$1 = [[]];
_shells({
	b: "b !;b%;<!><!><!>",
	b2: "b2 b4!b1; D ;<button class=kid> </button>"
});
var kid_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_show = _write_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	let value = input.label;
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_html(`<button class=kid>${_text_mark($scope1_id, "b", value)}</button>${_el_mark($scope1_id, "a")}`);
			_script($scope1_id, "b0");
			_script($scope1_id, "b1");
			_scope($scope1_id, { _: _scope_with_id($scope0_id) });
			return 0;
		}
	}, $scope0_id, "a", 1, $wg__input_show, 1, 0, 0, ["b2"], $scope0_reason, 1);
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "b3", value);
	_scope($scope0_id, { f: value });
	$wg__input_show || _resume_branch($scope0_id);
});

// template.marko
const $setup = [[[
	"Tc",
	"a5",
	"a4"
]], ["a6"]];
_shells({
	a4: "a4",
	a5: [[
		["a3"],
		[],
		["b>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `D l/${_w0}&b`)("b%c")};${/*@__PURE__*/ ((_w0) => `<span> </span>${_w0}<!>`)($template)}`],
	a: [$setup, "; D l%;<button class=page> </button><!><!>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 0), $cg__input_show = _client_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_label__closures = /* @__PURE__ */ new Set();
	const $input_show__closures = /* @__PURE__ */ new Set();
	const $n__closures = /* @__PURE__ */ new Set();
	let n = 0;
	_html(`<button class=page>${_text_mark($scope0_id, "b", n)}</button>${_el_mark($scope0_id, "a")}`);
	_try($scope0_id, "c", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_html(`<span>${_text_mark($scope1_id, "a", input.label)}</span>`);
		_set_scope_reason(_updates_from($scope0_reason, 0) << 1 | _updates_from($scope0_reason, 1) << 3);
		const $childScope = _peek_scope_id($scope1_id, "b", 0);
		kid_default({
			show: input.show,
			label: input.label
		});
		_patch_child_end();
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "a0", $cg__input_label);
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope1_id, "a1", $cg__input_show);
		!$cg__input_label && _patch_render($scope1_id, "a2", _filled_guard($scope0_reason, 0) && "^f");
		_subscribe($n__closures, _subscribe(_unfilled_if($scope0_reason, 1) && $input_show__closures, _subscribe(_unfilled_if($scope0_reason, 0) && $input_label__closures, _scope($scope1_id, {
			_: _scope_with_id($scope0_id),
			b: _existing_scope($childScope)
		}), $cg__input_label && "a0"), $cg__input_show && "a1"), "a3");
	}, void 0, () => {
		_scope_reason();
		_scope_id();
		_html("broken");
	}, 0, "a4", "a5");
	_script($scope0_id, "a6");
	_patch_let($scope0_id, "a7", n);
	_scope($scope0_id, {
		f: input.label,
		h: n,
		i: _write_if($scope0_reason, 0) && $input_label__closures,
		j: _write_if($scope0_reason, 1) && _unfilled_if($scope0_reason, 1) && $input_show__closures,
		k: $n__closures
	}) || _filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "xf", input.label, !_server_guard($scope0_reason, 0));
}, 1);
