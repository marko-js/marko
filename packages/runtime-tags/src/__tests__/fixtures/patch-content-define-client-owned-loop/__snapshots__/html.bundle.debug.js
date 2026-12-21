// template.marko
const $List_content__walks = " b";
const $List_content__template = "<ul></ul>";
const $template = /*@__PURE__*/ ((_w0, _w1) => `${_w0}${_w1}<button>+</button>`)($List_content__template, $List_content__template);
const $walks = /*@__PURE__*/ ((_w0, _w1) => `/${_w0}&/${_w1}& b`)($List_content__walks, $List_content__walks);
const $setup = [["#childScope/0>", "#childScope/1>"], ["__tests__/template.marko/effect#0"]];
_shells({
	"__tests__/template.marko": `__tests__/template.marko #childScope/0> #childScope/1>!__tests__/template.marko/effect#0;${((_w0, _w1) => `/${_w0}&/${_w1}& b`)($List_content__walks, $List_content__walks)};${((_w0, _w1) => `${_w0}${_w1}<button>+</button>`)($List_content__template, $List_content__template)}`,
	"__tests__/template.marko/shell#4": "__tests__/template.marko/shell#4;D%b%;<li><!><!></li>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_suffix = _client_guard($scope0_reason, 0), $wg__input_suffix = _write_guard($scope0_reason, 0), $wi__input_suffix = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_suffix__closures = new Set();
	let count = 1;
	const List = { content: _content("__tests__/template.marko/content#1", ({ items }) => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason(), $wg__items = _write_guard($scope1_reason, 0), $wi__items = _write_if($scope1_reason, 0);
		_html("<ul>");
		_for_of(items, (item) => {
			const $scope2_id = _scope_id();
			_html(`<li>${_text_mark($scope2_id, "#text/0", item, $wg__items, $scope1_reason, 0)}${_text_mark($scope2_id, "#text/1", input.suffix, $wg__input_suffix * 2, $scope0_reason, 0)}</li>`);
			$cg__input_suffix && _patch_render($scope2_id, "__tests__/template.marko/subscribe/input_suffix#2");
			_subscribe(_unfilled_if($scope0_reason, 0) && $input_suffix__closures, _scope($scope2_id, { _: ($wi__input_suffix || $wi__items) && _scope_with_id($scope1_id) }, "__tests__/template.marko", "4:6"), $cg__input_suffix && "__tests__/template.marko/subscribe/input_suffix#2", $wg__input_suffix || $wg__items);
		}, 0, $scope1_id, "#ul/0", 1, 1, 1, 0, 0, "__tests__/template.marko/shell#4", $scope1_reason, 0);
		_html(`</ul>${_el_mark($scope1_id, "#ul/0")}`);
		_scope($scope1_id, { _: ($wi__input_suffix || $wi__items) && _scope_with_id($scope0_id) }, "__tests__/template.marko", "2:2");
	}, $scope0_id) };
	_set_scope_reason(2);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	List.content({ items: count % 2 ? ["a"] : ["a", "b"] });
	_patch_child_end();
	_set_scope_reason(_updates_from($scope0_reason, 1) << 1);
	const $childScope2 = _peek_scope_id($scope0_id, "#childScope/1", 1);
	List.content({ items: input.items });
	_patch_child_end();
	_html(`<button>+</button>${_el_mark($scope0_id, "#button/2")}`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_patch_let($scope0_id, "__tests__/template.marko/fill/count#3", count);
	_scope($scope0_id, {
		input_suffix: input.suffix,
		count,
		"ClosureScopes:input_suffix/8": $wi__input_suffix && $input_suffix__closures,
		"#childScope/0": _existing_scope($childScope),
		"#childScope/1": _existing_scope($childScope2)
	}, "__tests__/template.marko", 0, {
		input_suffix: ["input.suffix"],
		count: "1:6"
	}) || _filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "PatchMarkedWrite:input_suffix", input.suffix, !_server_guard($scope0_reason, 0)) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_suffix#5", "input_suffix");
}, 1);
