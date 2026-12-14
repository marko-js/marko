// tags/kid.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = [[]];
_shells({
	"__tests__/tags/kid.marko": "__tests__/tags/kid.marko !;b%;<!><!><!>",
	"__tests__/tags/kid.marko_1*shell": "__tests__/tags/kid.marko_1*shell __tests__/tags/kid.marko_1_value#0:5/setup!__tests__/tags/kid.marko_1; D ;<button class=kid> </button>"
});
var kid_default = _template("__tests__/tags/kid.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_show = _write_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	let value = input.label;
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_html(`<button class=kid>${_text_mark($scope1_id, "#text/1", value)}</button>${_el_mark($scope1_id, "#button/0")}`);
			_script($scope1_id, "__tests__/tags/kid.marko_1_value#0:5");
			_script($scope1_id, "__tests__/tags/kid.marko_1");
			_scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/tags/kid.marko", "2:2");
			return 0;
		}
	}, $scope0_id, "#text/0", 1, $wg__input_show, 1, 0, 0, ["__tests__/tags/kid.marko_1*shell"], $scope0_reason, 1);
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "__tests__/tags/kid.marko_0_value#5/fill", value);
	_scope($scope0_id, { value }, "__tests__/tags/kid.marko", 0, { value: "1:6" });
	$wg__input_show || _resume_branch($scope0_id);
});

// template.marko
const $template = "<button class=page> </button><!><!>";
const $walks = " D l%c";
function fail() {
	throw new Error("local");
}
const $setup = [[[
	"PatchTryBody:#text/2",
	"__tests__/template.marko_1*content",
	"__tests__/template.marko_2*content"
]], ["__tests__/template.marko_0"]];
_shells({
	"__tests__/template.marko_2*content": "__tests__/template.marko_2*content",
	"__tests__/template.marko_1*content": [[
		["__tests__/template.marko_1_n#0:7/subscribe"],
		[],
		["#childScope/1>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `D l/${_w0}&b`)("b%c")};${/*@__PURE__*/ ((_w0) => `<span> </span>${_w0}<!>`)($template$1)}`],
	"__tests__/template.marko": [$setup, "; D l%;<button class=page> </button><!><!>"]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 0), $cg__input_show = _client_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_label__closures = new Set();
	const $input_show__closures = new Set();
	const $n__closures = new Set();
	let n = 0;
	_html(`<button class=page>${_text_mark($scope0_id, "#text/1", n)}</button>${_el_mark($scope0_id, "#button/0")}`);
	_try($scope0_id, "#text/2", () => {
		const $scope1_reason = _scope_reason();
		const $scope1_id = _scope_id();
		_html(`<span>${_text_mark($scope1_id, "#text/0", n === 1 ? fail() : input.label)}</span>`);
		_set_scope_reason(_updates_from($scope0_reason, 0) << 1 | _updates_from($scope0_reason, 1) << 3);
		const $childScope = _peek_scope_id($scope1_id, "#childScope/1", 0);
		kid_default({
			show: input.show,
			label: input.label
		});
		_patch_child_end();
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "__tests__/template.marko_1_input_label#0:5/subscribe", $cg__input_label);
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope1_id, "__tests__/template.marko_1_input_show#0:6/subscribe", $cg__input_show);
		!$cg__input_label && _patch_render($scope1_id, "__tests__/template.marko_1_input_label#0:5_n#0:7/setup", _filled_guard($scope0_reason, 0) && "^input_label");
		_subscribe($n__closures, _subscribe(_unfilled_if($scope0_reason, 1) && $input_show__closures, _subscribe(_unfilled_if($scope0_reason, 0) && $input_label__closures, _scope($scope1_id, {
			_: _scope_with_id($scope0_id),
			"#childScope/1": _existing_scope($childScope)
		}, "__tests__/template.marko", "4:2"), $cg__input_label && "__tests__/template.marko_1_input_label#0:5/subscribe"), $cg__input_show && "__tests__/template.marko_1_input_show#0:6/subscribe"), "__tests__/template.marko_1_n#0:7/subscribe");
	}, void 0, () => {
		_scope_reason();
		const $scope2_id = _scope_id();
		_html("broken");
	}, 0, "__tests__/template.marko_2*content", "__tests__/template.marko_1*content");
	_script($scope0_id, "__tests__/template.marko_0");
	_patch_let($scope0_id, "__tests__/template.marko_0_n#7/fill", n);
	_scope($scope0_id, {
		input_label: input.label,
		n,
		"ClosureScopes:input_label/8": _write_if($scope0_reason, 0) && $input_label__closures,
		"ClosureScopes:input_show/9": _write_if($scope0_reason, 1) && _unfilled_if($scope0_reason, 1) && $input_show__closures,
		"ClosureScopes:n/10": $n__closures
	}, "__tests__/template.marko", 0, {
		input_label: ["input.label"],
		n: "2:6"
	}) || _filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label, !_server_guard($scope0_reason, 0));
}, 1);
