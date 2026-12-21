// tags/counter.marko
const $template$1 = "<button>+</button><!><!>";
const $walks$1 = " b%c";
const $setup$1 = [[], ["__tests__/tags/counter.marko/effect#0"]];
_shells({ "__tests__/tags/counter.marko": "__tests__/tags/counter.marko !__tests__/tags/counter.marko/effect#0; b%;<button>+</button><!><!>" });
var counter_default = _template("__tests__/tags/counter.marko", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_content = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let count = 10;
	_html(`<button>+</button>${_el_mark($scope0_id, "#button/0")}`);
	_dynamic_tag($scope0_id, "#text/1", _client_renders($scope0_reason, 0) ? 0 : input.content, { value: count });
	_script($scope0_id, "__tests__/tags/counter.marko/effect#0");
	!_client_guard($scope0_reason, 0) && _patch_render($scope0_id, "__tests__/tags/counter.marko/setup/input_content+count#2", $fg__input_content && "input_content");
	_patch_let($scope0_id, "__tests__/tags/counter.marko/fill/count#1", count);
	_scope($scope0_id, {
		input_content: input.content,
		count
	}, "__tests__/tags/counter.marko", 0, {
		input_content: ["input.content"],
		count: "1:6"
	}) || $fg__input_content && _patch_write($scope0_id, "PatchMarkedWrite:input_content", input.content, !_server_guard($scope0_reason, 0));
});

// template.marko
const $Label_content__walks = "D l";
const $Label_content__template = "<b> </b>";
const $template = /*@__PURE__*/ ((_w0, _w1) => `<button>+</button>${_w0}${_w1}<!>`)($Label_content__template, $template$1);
const $walks = /*@__PURE__*/ ((_w0, _w1) => ` b/${_w0}&/${_w1}&b`)($Label_content__walks, $walks$1);
const $setup = [
	[],
	["__tests__/template.marko/effect#0"],
	["#childScope/1>", [[""]]],
	["#childScope/2>", $setup$1]
];
_shells({ "__tests__/template.marko": [$setup, `;${((_w0, _w1) => ` b/${_w0}&/${_w1}&b`)($Label_content__walks, $walks$1)};${((_w0, _w1) => `<button>+</button>${_w0}${_w1}<!>`)($Label_content__template, $template$1)}`] });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_show = _updates_from($scope0_reason, 0), $wi__input_show = _write_if($scope0_reason, 0), $cg__input_show = _client_guard($scope0_reason, 0), $wg__input_show = _write_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_show__closures = new Set();
	let count = 0;
	_html(`<button>+</button>${_el_mark($scope0_id, "#button/0")}`);
	const Label = { content: _content("__tests__/template.marko/content#1", ({ value }) => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason(), $wg__value = _write_guard($scope1_reason, 0);
		_html(`<b>${_text_mark($scope1_id, "#text/0", input.show ? value : "-", $wg__input_show || $wg__value, (1 | $uf__input_show) << 1, 0)}</b>`);
		_unfilled_if($scope0_reason, 0) && $cg__input_show && _patch_subscribe($scope1_id, "__tests__/template.marko/subscribe/input_show#2");
		_patch_render($scope1_id, "__tests__/template.marko/setup/input_show+value#6", _filled_guard($scope0_reason, 0) && "^input_show", (1 | $uf__input_show) << 1, 0);
		_subscribe(_unfilled_if($scope0_reason, 0) && $input_show__closures, _scope($scope1_id, {
			value: $wi__input_show && value,
			_: ($wi__input_show || _write_if($scope1_reason, 0)) && _scope_with_id($scope0_id)
		}, "__tests__/template.marko", "3:2", { value: "3:17" }), $cg__input_show && "__tests__/template.marko/subscribe/input_show#2", $wg__input_show || $wg__value);
		$wg__input_show || $wg__value || _resume_branch($scope1_id);
	}, $scope0_id) };
	_set_scope_reason(2);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/1", 0);
	Label.content({ value: count });
	_patch_child_end();
	_set_scope_reason(0);
	const $childScope2 = _peek_scope_id($scope0_id, "#childScope/2", 1);
	counter_default({ content: _content_resume("__tests__/template.marko/content#3", ({ value }) => {
		const $scope2_reason = _scope_reason(), $wg__value2 = _write_guard($scope2_reason, 0);
		const $scope2_id = _scope_id();
		_html(`<i>${_text_mark($scope2_id, "#text/0", input.show ? value : "-", $wg__input_show || $wg__value2)}</i>`);
		_patch_render($scope2_id, "__tests__/template.marko/setup/input_show+value#8", _filled_guard($scope0_reason, 0) && "^input_show", (2 | $uf__input_show) << 1, 0);
		_subscribe($wi__input_show && $input_show__closures, _scope($scope2_id, {
			value: $wi__input_show && value,
			_: _scope_with_id($scope0_id),
			"ClosureSignalIndex:input_show/7": $wi__input_show && 1
		}, "__tests__/template.marko", "7:2", { value: "7:12" }), "__tests__/template.marko/subscribe/input_show#4", $wg__input_show || $wg__value2);
	}, $scope0_id) });
	_patch_child_end();
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_patch_let($scope0_id, "__tests__/template.marko/fill/count#5", count);
	_scope($scope0_id, {
		input_show: input.show,
		count,
		"ClosureScopes:input_show/7": $wi__input_show && $input_show__closures,
		"#childScope/1": _existing_scope($childScope),
		"#childScope/2": _existing_scope($childScope2)
	}, "__tests__/template.marko", 0, {
		input_show: ["input.show"],
		count: "1:6"
	}) || _filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "PatchMarkedWrite:input_show", input.show, !_server_guard($scope0_reason, 0)) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_show#7", "input_show");
}, 1);
