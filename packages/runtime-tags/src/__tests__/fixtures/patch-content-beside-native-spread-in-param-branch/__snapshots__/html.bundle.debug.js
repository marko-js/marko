// tags/wrap.marko
const $template$2 = "<div></div><!><!>";
const $walks$2 = " b%c";
const $setup$2 = [[], ["__tests__/tags/wrap.marko/effect/input#0"]];
_shells({
	"__tests__/tags/wrap.marko": "__tests__/tags/wrap.marko !__tests__/tags/wrap.marko/effect/input#0; b%;<div></div><!><!>",
	"__tests__/tags/wrap.marko/shell#1": "__tests__/tags/wrap.marko/shell#1;b%;<!><!><!>"
});
var wrap_default = _template("__tests__/tags/wrap.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_show = _unfilled_if($scope0_reason, 2), $fg__input_content = _filled_guard($scope0_reason, 3);
	const $scope0_id = _scope_id();
	_html("<div");
	_attrs_content(input, "#div/0", $scope0_id, "div", 1, 0, 0, $scope0_reason, 1);
	_html(`</div>${_el_mark($scope0_id, "#div/0")}`);
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_dynamic_tag($scope1_id, "#text/0", input.content, {}, 10, 0, 0, _write_guard($scope0_reason, 3), $scope0_reason, 3);
			_client_guard($scope0_reason, 3) && _patch_render($scope1_id, "__tests__/tags/wrap.marko/setup/input_content#2");
			_write_if($scope0_reason, 0) && _scope($scope1_id, { _: _write_if($scope0_reason, 3) && _scope_with_id($scope0_id) }, "__tests__/tags/wrap.marko", "2:2");
			return 0;
		}
	}, $scope0_id, "#text/1", 1, _write_guard($scope0_reason, 2), 1, 0, 0, ["__tests__/tags/wrap.marko/shell#1"], $scope0_reason, 2);
	_script($scope0_id, "__tests__/tags/wrap.marko/effect/input#0");
	$fg__input_content && _client_guard($scope0_reason, 2) && _patch_render($scope0_id, "__tests__/tags/wrap.marko/setup/input_content#2", "input_content");
	_scope($scope0_id, { input_content: _write_if($scope0_reason, 2) && ($ui__input_show || _unfilled_if($scope0_reason, 3)) && input.content }, "__tests__/tags/wrap.marko", 0, {
		input_content: ["input.content"],
		"EventAttributes:#div/0": ["...input", "1:9"]
	}) || $fg__input_content && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_content", input.content, !_server_guard($scope0_reason, 3));
});

// tags/outer.marko
const $template$1 = /*@__PURE__*/ ((_w0) => `${_w0}<!>`)($template$2);
const $walks$1 = /*@__PURE__*/ ((_w0) => `/${_w0}&b`)($walks$2);
const $setup$1 = [
	[],
	[],
	["#childScope/0>", $setup$2]
];
_shells({
	"__tests__/tags/outer.marko/content#0": "__tests__/tags/outer.marko/content#0",
	"__tests__/tags/outer.marko": [$setup$1, `;${((_w0) => `/${_w0}&b`)($walks$2)};${((_w0) => `${_w0}<!>`)($template$2)}`]
});
var outer_default = _template("__tests__/tags/outer.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_value = _client_guard($scope0_reason, 2), $wg__input_value = _write_guard($scope0_reason, 2), $uf__input_show = _updates_from($scope0_reason, 1), $ui__input_show = _unfilled_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_value__closures = new Set();
	_set_scope_reason($uf__input_show << 1 | $uf__input_show << 3 | $uf__input_show << 5 | $uf__input_show << 7);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	wrap_default({
		show: input.show,
		content: _content_resume("__tests__/tags/outer.marko/content#0", () => {
			const $scope1_reason = _scope_reason();
			const $scope1_id = _scope_id();
			_html(_text_mark($scope1_id, "#text/0", input.value, $wg__input_value, $scope0_reason, 2));
			$cg__input_value && _patch_render($scope1_id, "__tests__/tags/outer.marko/subscribe/input_value#1");
			_subscribe(_unfilled_if($scope0_reason, 2) && $input_value__closures, _scope($scope1_id, { _: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id) }, "__tests__/tags/outer.marko", "1:2"), $cg__input_value && "__tests__/tags/outer.marko/subscribe/input_value#1", $wg__input_value);
			$wg__input_value || _resume_branch($scope1_id);
		}, $scope0_id)
	});
	_patch_child_end();
	_scope($scope0_id, {
		input_value: _write_if($scope0_reason, 1) && ($ui__input_show || _unfilled_if($scope0_reason, 2)) && input.value,
		"ClosureScopes:input_value/5": _write_if($scope0_reason, 2) && $input_value__closures,
		"#childScope/0": _existing_scope($childScope)
	}, "__tests__/tags/outer.marko", 0, { input_value: ["input.value"] }) || _filled_guard($scope0_reason, 2) && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_value", input.value, !_server_guard($scope0_reason, 2)) && _client_guard($scope0_reason, 1) && _patch_subscribers($scope0_id, "__tests__/tags/outer.marko/subscribers/input_value#2", "input_value");
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `${_w0}<button>inc</button>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `/${_w0}& b`)($walks$1);
const $setup = [
	[],
	["__tests__/template.marko/effect#0"],
	["#childScope/0>", $setup$1]
];
_shells({ "__tests__/template.marko": [$setup, `;${((_w0) => `/${_w0}& b`)($walks$1)};${((_w0) => `${_w0}<button>inc</button>`)($template$1)}`] });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_value = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let x = 1;
	_set_scope_reason(102 | _updates_from($scope0_reason, 1) << 3);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	outer_default({
		value: input.value + x,
		show: input.show
	});
	_patch_child_end();
	_html(`<button>inc</button>${_el_mark($scope0_id, "#button/1")}`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	!_client_guard($scope0_reason, 0) && _patch_render($scope0_id, "__tests__/template.marko/setup/input_value+x#2", $fg__input_value && "input_value");
	_patch_let($scope0_id, "__tests__/template.marko/fill/x#1", x);
	_scope($scope0_id, {
		input_value: input.value,
		x,
		"#childScope/0": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, {
		input_value: ["input.value"],
		x: "1:6"
	}) || $fg__input_value && _patch_write($scope0_id, "PatchMarkedWrite:input_value", input.value, !_server_guard($scope0_reason, 0));
}, 1);
