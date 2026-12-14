// tags/card.marko
const $template$1 = "<section><button>clear</button><!></section>";
const $walks$1 = "D b%l";
const $setup$1 = [[], ["__tests__/tags/card.marko_0"]];
_shells({ "__tests__/tags/card.marko": "__tests__/tags/card.marko !__tests__/tags/card.marko_0;D b%;<section><button>clear</button><!></section>" });
var card_default = _template("__tests__/tags/card.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let c = input.content;
	_html(`<section><button>clear</button>${_el_mark($scope0_id, "#button/0")}`);
	_dynamic_tag($scope0_id, "#text/1", _client_renders($scope0_reason, 0) ? 0 : c, {}, 2, 0, 0, 1, _client_guard($scope0_reason, 0) << 1, 0, 1);
	_html("</section>");
	_script($scope0_id, "__tests__/tags/card.marko_0");
	_scope($scope0_id, {}, "__tests__/tags/card.marko", 0);
});

// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = [[]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko;b%;<!><!><!>",
	"__tests__/template.marko_1*shell": [[
		[],
		[],
		["#childScope/0>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks$1)};${$template$1}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_tag = _write_guard($scope0_reason, 2), $ui__input_show = _unfilled_if($scope0_reason, 0), $wi__input_tag = _write_if($scope0_reason, 2), $wg__input_p = _write_guard($scope0_reason, 3), $sg__input_label = _server_guard($scope0_reason, 1), $sg__input_tag = _server_guard($scope0_reason, 2), $sg__input_p = _server_guard($scope0_reason, 3), $wi__input_label = _write_if($scope0_reason, 1), $wi__input_p = _write_if($scope0_reason, 3);
	const $scope0_id = _scope_id();
	let $input_label__closures;
	let $input_tag__closures;
	let $input_p__closures;
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			$input_label__closures ||= new Set();
			$input_tag__closures ||= new Set();
			$input_p__closures ||= new Set();
			_set_scope_reason(0);
			const $childScope = _peek_scope_id($scope1_id, "#childScope/0", 2);
			card_default({ content: _content_resume("__tests__/template.marko_2*content", () => {
				const $scope2_reason = _scope_reason();
				const $scope2_id = _scope_id();
				const Inner = { content: _content_resume("__tests__/template.marko_3*content", () => {
					const $scope3_id = _scope_id();
					const $scope3_reason = _scope_reason();
					_html(`<b>${_text_mark($scope3_id, "#text/1", input.label, _write_guard($scope0_reason, 1))}</b>${_el_mark($scope3_id, "#b/0")}`);
					_script($scope3_id, "__tests__/template.marko_3");
					_client_guard($scope0_reason, 1) && _patch_render($scope3_id, "__tests__/template.marko_3_input_label#0:4/subscribe");
					_subscribe($wi__input_label && $input_label__closures, _scope($scope3_id, { _: _scope_with_id($scope2_id) }, "__tests__/template.marko", "3:6"), "__tests__/template.marko_3_input_label#0:4/subscribe");
				}, $scope2_id) };
				_dynamic_tag($scope2_id, "#text/0", _client_renders($scope0_reason, 2) ? 0 : input.tag, { content: Inner }, 0, 0, 0, $wg__input_tag);
				_await($scope2_id, "#text/1", input.p, (v) => {
					const $scope4_id = _scope_id();
					_dynamic_tag($scope4_id, "#text/0", _client_renders($scope0_reason, 2) ? 0 : input.tag, { content: Inner }, 8, 0, 0, $wg__input_tag);
					_html(_text_mark($scope4_id, "#text/1", v, $wg__input_p * 2));
					_subscribe($wi__input_tag && $input_tag__closures, _scope($scope4_id, { "ClosureSignalIndex:input_tag/8": $wi__input_tag && 1 }, "__tests__/template.marko", "5:6"), "__tests__/template.marko_4_input_tag#0:5/subscribe", $wg__input_tag || $wg__input_p);
				}, void 0, 1, 0, 1, $scope0_reason, 3);
				_client_guard($scope0_reason, 3) && _patch_render($scope2_id, "__tests__/template.marko_2_input_p#0:6/subscribe");
				_subscribe($wi__input_p && $input_p__closures, _subscribe($wi__input_tag && $input_tag__closures, _scope($scope2_id, {
					Inner: $wi__input_tag && Inner,
					_: _scope_with_id($scope1_id)
				}, "__tests__/template.marko", "2:4", { Inner: "3:13" }), "__tests__/template.marko_2_input_tag#0:5/subscribe", $wg__input_tag), "__tests__/template.marko_2_input_p#0:6/subscribe", $wg__input_tag);
				$wg__input_tag || $wg__input_p && _resume_branch($scope2_id);
			}, $scope1_id) });
			_patch_child_end();
			_scope($scope1_id, {
				_: _scope_with_id($scope0_id),
				"#childScope/0": _existing_scope($childScope)
			}, "__tests__/template.marko", "1:2");
			return 0;
		}
	}, $scope0_id, "#text/0", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["__tests__/template.marko_1*shell"], $scope0_reason, 0);
	_scope($scope0_id, {
		input_label: (!$sg__input_label || $ui__input_show || $input_label__closures) && input.label,
		input_tag: (!$sg__input_tag || $ui__input_show || $input_tag__closures) && input.tag,
		input_p: (!$sg__input_p || $ui__input_show || $input_p__closures) && input.p,
		"ClosureScopes:input_label/7": $wi__input_label && $input_label__closures,
		"ClosureScopes:input_tag/8": $wi__input_tag && $input_tag__closures,
		"ClosureScopes:input_p/9": $wi__input_p && $input_p__closures
	}, "__tests__/template.marko", 0, {
		input_label: ["input.label"],
		input_tag: ["input.tag"],
		input_p: ["input.p"]
	}) || (_filled_guard($scope0_reason, 1) && (!$sg__input_label || $ui__input_show || $input_label__closures) && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label, !$sg__input_label) && _patch_subscribers($scope0_id, "__tests__/template.marko_0_input_label#4/subscribers", "input_label"), _filled_guard($scope0_reason, 2) && (!$sg__input_tag || $ui__input_show || $input_tag__closures) && _patch_write($scope0_id, "PatchMarkedWrite:input_tag", input.tag, !$sg__input_tag) && _patch_subscribers($scope0_id, "__tests__/template.marko_0_input_tag#5/subscribers", "input_tag"), _filled_guard($scope0_reason, 3) && (!$sg__input_p || $ui__input_show || $input_p__closures) && _patch_write($scope0_id, "PatchMarkedWrite:input_p", input.p, !$sg__input_p) && _patch_subscribers($scope0_id, "__tests__/template.marko_0_input_p#6/subscribers", "input_p"));
}, 1);
