// tags/card.marko
const $template$1 = "<section><button>clear</button><!></section>";
const $walks$1 = "D b%l";
const $setup$1 = [[], ["__tests__/tags/card.marko/effect#0"]];
_shells({ "__tests__/tags/card.marko": "__tests__/tags/card.marko !__tests__/tags/card.marko/effect#0;D b%;<section><button>clear</button><!></section>" });
var card_default = _template("__tests__/tags/card.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let c = input.content;
	_html(`<section><button>clear</button>${_el_mark($scope0_id, "#button/0")}`);
	_dynamic_tag($scope0_id, "#text/1", _client_renders($scope0_reason, 0) ? 0 : c, { n: 2 });
	_html("</section>");
	_script($scope0_id, "__tests__/tags/card.marko/effect#0");
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "__tests__/tags/card.marko/fill/c#1", c);
	_scope($scope0_id, {}, "__tests__/tags/card.marko", 0);
});

// template.marko
const $Row_content__walks = "D%c%l";
const $Row_content__template = "<em><!> <!></em>";
const $Outer_content__walks = /*@__PURE__*/ ((_w0) => `/${_w0}&`)($Row_content__walks);
const $Outer_content__template = $Row_content__template;
const $template = /*@__PURE__*/ ((_w0, _w1) => `${_w0}${_w1}`)($Outer_content__template, $template$1);
const $walks = /*@__PURE__*/ ((_w0, _w1) => `0${_w0}&/${_w1}&`)($Outer_content__walks, $walks$1);
const $setup = [
	[],
	[],
	["#childScope/0>", [["#childScope/0>"]]],
	["#childScope/2>", $setup$1]
];
_shells({
	"__tests__/template.marko/content#1": "__tests__/template.marko/content#1",
	"__tests__/template.marko": [$setup, `;${((_w0, _w1) => `0${_w0}&/${_w1}&`)($Outer_content__walks, $walks$1)};${((_w0, _w1) => `${_w0}${_w1}`)($Outer_content__template, $template$1)}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 0), $wg__input_label = _write_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_label__closures = new Set();
	const Outer = { content: _content("__tests__/template.marko/content#0", () => {
		const $scope1_id = _scope_id();
		_scope_reason();
		const Row = { content: _content_resume("__tests__/template.marko/content#1", ({ n }) => {
			const $scope2_id = _scope_id();
			const $scope2_reason = _scope_reason(), $wg__n = _write_guard($scope2_reason, 0);
			_html(`<em>${_text_mark($scope2_id, "#text/0", input.label, $wg__input_label, $scope0_reason, 0)} ${_text_mark($scope2_id, "#text/1", n, $wg__n * 2, $scope2_reason, 0)}</em>`);
			_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope2_id, "__tests__/template.marko/subscribe/input_label#2", $cg__input_label);
			_subscribe(_unfilled_if($scope0_reason, 0) && $input_label__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }, "__tests__/template.marko", "2:4"), $cg__input_label && "__tests__/template.marko/subscribe/input_label#2", $wg__input_label || $wg__n);
			$wg__input_label || $wg__n || _resume_branch($scope2_id);
		}, $scope1_id) };
		_set_scope_reason(0);
		const $childScope = _peek_scope_id($scope1_id, "#childScope/0", 0);
		Row.content({ n: 1 });
		_patch_child_end();
		const $return = Row;
		_scope($scope1_id, {
			_: _scope_with_id($scope0_id),
			"#childScope/0": _existing_scope($childScope)
		}, "__tests__/template.marko", "1:2");
		return $return;
	}, $scope0_id) };
	const $childScope2 = _peek_scope_id($scope0_id, "#childScope/0", 1);
	let Row = Outer.content({});
	_patch_child_end();
	_set_scope_reason(0);
	const $childScope3 = _peek_scope_id($scope0_id, "#childScope/2", 2);
	card_default({ content: Row });
	_patch_child_end();
	_scope($scope0_id, {
		input_label: input.label,
		"ClosureScopes:input_label/7": _write_if($scope0_reason, 0) && $input_label__closures,
		"#childScope/0": _existing_scope($childScope2),
		"#childScope/2": _existing_scope($childScope3)
	}, "__tests__/template.marko", 0, { input_label: ["input.label"] }) || _filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label, !_server_guard($scope0_reason, 0)) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_label#3", "input_label");
}, 1);
