// tags/card.marko
const $template$2 = "<section><button>clear</button><!></section>";
const $walks$2 = "D b%l";
const $setup$2 = [[], ["__tests__/tags/card.marko/effect#0"]];
_shells({ "__tests__/tags/card.marko": "__tests__/tags/card.marko !__tests__/tags/card.marko/effect#0;D b%;<section><button>clear</button><!></section>" });
var card_default = _template("__tests__/tags/card.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let c = input.content;
	_html(`<section><button>clear</button>${_el_mark($scope0_id, "#button/0")}`);
	_dynamic_tag($scope0_id, "#text/1", _client_renders($scope0_reason, 0) ? 0 : c, {}, 2, 0, 0, 1, _client_guard($scope0_reason, 0) << 1, 0, 1);
	_html("</section>");
	_script($scope0_id, "__tests__/tags/card.marko/effect#0");
	_scope($scope0_id, {}, "__tests__/tags/card.marko", 0);
});

// tags/outer.marko
const $template$1 = $template$2;
const $walks$1 = /*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks$2);
const $setup$1 = [
	[],
	[],
	["#childScope/0>", $setup$2]
];
_shells({ "__tests__/tags/outer.marko": [$setup$1, `;${((_w0) => `/${_w0}&`)($walks$2)};${$template$2}`] });
var outer_default = _template("__tests__/tags/outer.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_content = _write_guard($scope0_reason, 0), $wi__input_content = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_content__closures = new Set();
	_set_scope_reason(0);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 1);
	card_default({ content: _content_resume("__tests__/tags/outer.marko/content#0", () => {
		const $scope1_reason = _scope_reason();
		const $scope1_id = _scope_id();
		_html("<b>");
		_dynamic_tag($scope1_id, "#text/0", input.content, {}, 0, 0, 0, $wg__input_content);
		_html("</b>");
		_client_guard($scope0_reason, 0) && _patch_render($scope1_id, "__tests__/tags/outer.marko/subscribe/input_content#1");
		_subscribe($wi__input_content && $input_content__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/tags/outer.marko", "1:2"), "__tests__/tags/outer.marko/subscribe/input_content#1", $wg__input_content);
	}, $scope0_id) });
	_patch_child_end();
	_scope($scope0_id, {
		input_content: input.content,
		"ClosureScopes:input_content/4": $wi__input_content && $input_content__closures,
		"#childScope/0": _existing_scope($childScope)
	}, "__tests__/tags/outer.marko", 0, { input_content: ["input.content"] }) || _filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "PatchMarkedWrite:input_content", input.content, !_server_guard($scope0_reason, 0)) && _patch_subscribers($scope0_id, "__tests__/tags/outer.marko/subscribers/input_content#2", "input_content");
});

// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = [[]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko;b%;<!><!><!>",
	"__tests__/template.marko/shell#2": [[
		[],
		[],
		["#childScope/0>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks$1)};${$template$1}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_label = _write_guard($scope0_reason, 1), $sg__input_label = _server_guard($scope0_reason, 1), $wi__input_label = _write_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	let $input_label__closures;
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			$input_label__closures ||= new Set();
			_set_scope_reason(0);
			const $childScope = _peek_scope_id($scope1_id, "#childScope/0", 0);
			outer_default({ content: _content_resume("__tests__/template.marko/content#0", () => {
				const $scope2_reason = _scope_reason();
				const $scope2_id = _scope_id();
				_html(`<em>static ${_text_mark($scope2_id, "#text/0", input.label, $wg__input_label * 2)}</em>`);
				_client_guard($scope0_reason, 1) && _patch_render($scope2_id, "__tests__/template.marko/subscribe/input_label#1");
				_subscribe($wi__input_label && $input_label__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }, "__tests__/template.marko", "1:17"), "__tests__/template.marko/subscribe/input_label#1", $wg__input_label);
			}, $scope1_id) });
			_patch_child_end();
			_scope($scope1_id, {
				_: _scope_with_id($scope0_id),
				"#childScope/0": _existing_scope($childScope)
			}, "__tests__/template.marko", "1:2");
			return 0;
		}
	}, $scope0_id, "#text/0", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["__tests__/template.marko/shell#2"], $scope0_reason, 0);
	_scope($scope0_id, {
		input_label: (!$sg__input_label || _unfilled_if($scope0_reason, 0) || $input_label__closures) && input.label,
		"ClosureScopes:input_label/5": $wi__input_label && $input_label__closures
	}, "__tests__/template.marko", 0, { input_label: ["input.label"] }) || _filled_guard($scope0_reason, 1) && (!$sg__input_label || _unfilled_if($scope0_reason, 0) || $input_label__closures) && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label, !$sg__input_label) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_label#3", "input_label");
}, 1);
