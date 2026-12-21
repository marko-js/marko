// tags/card.marko
const $template$1 = "<section><button>clear</button><!></section>";
const $walks$1 = "D b%l";
const $setup$1 = [[], ["__tests__/tags/card.marko/effect#0"]];
_shells({ "__tests__/tags/card.marko": "__tests__/tags/card.marko !__tests__/tags/card.marko/effect#0;D b%;<section><button>clear</button><!></section>" });
var card_default = _template("__tests__/tags/card.marko", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_content = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let open = true;
	_html(`<section><button>clear</button>${_el_mark($scope0_id, "#button/0")}`);
	_if(() => {
		if (open) {
			const $scope1_id = _scope_id();
			_dynamic_tag($scope1_id, "#text/0", input.content, {}, 0, 0, 0, _write_guard($scope0_reason, 0));
			_client_guard($scope0_reason, 0) && _patch_render($scope1_id, "__tests__/tags/card.marko/setup/input_content#2");
			_scope($scope1_id, {}, "__tests__/tags/card.marko", "4:4");
			return 0;
		}
	}, $scope0_id, "#text/1");
	_html("</section>");
	_script($scope0_id, "__tests__/tags/card.marko/effect#0");
	$fg__input_content && _patch_render($scope0_id, "__tests__/tags/card.marko/setup/input_content#2", "input_content");
	_patch_let($scope0_id, "__tests__/tags/card.marko/fill/open#1", open);
	_scope($scope0_id, { input_content: input.content }, "__tests__/tags/card.marko", 0, { input_content: ["input.content"] }) || $fg__input_content && _patch_write($scope0_id, "PatchMarkedWrite:input_content", input.content, !_server_guard($scope0_reason, 0));
});

// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = [[]];
_shells({
	"__tests__/template.marko/content#0": [[
		[],
		[],
		["#childScope/0>", $setup$1]
	]],
	"__tests__/template.marko": "__tests__/template.marko;b%;<!><!><!>",
	"__tests__/template.marko/shell#3": "__tests__/template.marko/shell#3;b%;<!><!><!>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_label = _write_guard($scope0_reason, 2), $ui__input_show = _unfilled_if($scope0_reason, 0), $sg__input_label = _server_guard($scope0_reason, 2), $fg__input_el = _filled_guard($scope0_reason, 1), $wi__input_label = _write_if($scope0_reason, 2);
	const $scope0_id = _scope_id();
	let $input_label__closures;
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			$input_label__closures ||= new Set();
			_dynamic_tag($scope1_id, "#text/0", _client_renders($scope0_reason, 1) ? 0 : input.el || "div", {}, 10, _content_resume("__tests__/template.marko/content#0", () => {
				const $scope2_id = _scope_id();
				_scope_reason();
				_set_scope_reason(0);
				const $childScope = _peek_scope_id($scope2_id, "#childScope/0", 0);
				card_default({ content: _content_resume("__tests__/template.marko/content#1", () => {
					const $scope3_reason = _scope_reason();
					const $scope3_id = _scope_id();
					_html(`<em>static ${_text_mark($scope3_id, "#text/0", input.label, $wg__input_label * 2)}</em>`);
					_client_guard($scope0_reason, 2) && _patch_render($scope3_id, "__tests__/template.marko/subscribe/input_label#2");
					_subscribe($wi__input_label && $input_label__closures, _scope($scope3_id, { _: _scope_with_id($scope2_id) }, "__tests__/template.marko", "3:6"), "__tests__/template.marko/subscribe/input_label#2", $wg__input_label);
				}, $scope2_id) });
				_patch_child_end();
				_scope($scope2_id, {
					_: _scope_with_id($scope1_id),
					"#childScope/0": _existing_scope($childScope)
				}, "__tests__/template.marko", "2:6");
			}, $scope1_id), 0, _write_guard($scope0_reason, 1), $scope0_reason, 1);
			_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "__tests__/template.marko/setup/input_el#4");
			_scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "1:2");
			return 0;
		}
	}, $scope0_id, "#text/0", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["__tests__/template.marko/shell#3"], $scope0_reason, 0);
	$fg__input_el && _client_guard($scope0_reason, 0) && _patch_render($scope0_id, "__tests__/template.marko/setup/input_el#4", "input_el");
	_scope($scope0_id, {
		input_el: _write_if($scope0_reason, 0) && ($ui__input_show || _unfilled_if($scope0_reason, 1)) && input.el,
		input_label: (!$sg__input_label || $ui__input_show || $input_label__closures) && input.label,
		"ClosureScopes:input_label/7": $wi__input_label && $input_label__closures
	}, "__tests__/template.marko", 0, {
		input_el: ["input.el"],
		input_label: ["input.label"]
	}) || ($fg__input_el && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_el", input.el, !_server_guard($scope0_reason, 1)), _filled_guard($scope0_reason, 2) && (!$sg__input_label || $ui__input_show || $input_label__closures) && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label, !$sg__input_label) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_label#5", "input_label"));
}, 1);
