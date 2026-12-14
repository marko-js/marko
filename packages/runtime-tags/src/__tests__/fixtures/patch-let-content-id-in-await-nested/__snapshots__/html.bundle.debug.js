// tags/card.marko
const $template$1 = "<section><button>clear</button><!><!></section>";
const $walks$1 = "D b%b%l";
const $setup$1 = [[], ["__tests__/tags/card.marko_0"]];
_shells({ "__tests__/tags/card.marko": "__tests__/tags/card.marko !__tests__/tags/card.marko_0;D b%b%;<section><button>clear</button><!><!></section>" });
var card_default = _template("__tests__/tags/card.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_content = _client_guard($scope0_reason, 0), $cr__input_content = _client_renders($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let c = input.content;
	_html(`<section><button>clear</button>${_el_mark($scope0_id, "#button/0")}`);
	_dynamic_tag($scope0_id, "#text/1", $cr__input_content ? 0 : c, {}, 2, 0, 0, 1, $cg__input_content << 1, 0, 1);
	_dynamic_tag($scope0_id, "#text/2", $cr__input_content ? 0 : c, {}, 10, 0, 0, 1, $cg__input_content << 1, 0, 1);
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
	const $scope0_reason = _scope_reason(), $wg__input_p = _write_guard($scope0_reason, 1), $wg__input_label = _write_guard($scope0_reason, 2), $ui__input_show = _unfilled_if($scope0_reason, 0), $sg__input_p = _server_guard($scope0_reason, 1), $sg__input_label = _server_guard($scope0_reason, 2), $wi__input_label = _write_if($scope0_reason, 2), $wi__input_p = _write_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	let $input_label__closures;
	let $input_p__closures;
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			$input_label__closures ||= new Set();
			$input_p__closures ||= new Set();
			_set_scope_reason(0);
			const $childScope = _peek_scope_id($scope1_id, "#childScope/0", 1);
			card_default({ content: _content_resume("__tests__/template.marko_2*content", () => {
				_scope_reason();
				const $scope2_id = _scope_id();
				_set_scope_reason(0);
				_patch_child(0, "#childScope/0");
				card_default({ content: _content_resume("__tests__/template.marko_3*content", () => {
					_scope_reason();
					const $scope3_id = _scope_id();
					_await($scope3_id, "#text/0", input.p, (v) => {
						const $scope4_id = _scope_id();
						const uid = _id("uid");
						_html(`<input${_attr("id", uid)}><label${_attr("for", uid)}>${_text_mark($scope4_id, "#text/2", v, $wg__input_p)}${_text_mark($scope4_id, "#text/3", input.label, $wg__input_label * 2)}</label>`);
						_client_guard($scope0_reason, 2) && _patch_render($scope4_id, "__tests__/template.marko_4_input_label#0:5/subscribe");
						_subscribe($wi__input_label && $input_label__closures, _scope($scope4_id, {}, "__tests__/template.marko", "4:8"), "__tests__/template.marko_4_input_label#0:5/subscribe", $wg__input_p || $wg__input_label);
					}, void 0, 1, 0, 0, $scope0_reason, 1);
					_client_guard($scope0_reason, 1) && _patch_render($scope3_id, "__tests__/template.marko_3_input_p#0:4/subscribe");
					_subscribe($wi__input_p && $input_p__closures, _scope($scope3_id, { _: _scope_with_id($scope2_id) }, "__tests__/template.marko", "3:6"), "__tests__/template.marko_3_input_p#0:4/subscribe", 0);
					$wg__input_p && _resume_branch($scope3_id);
				}, $scope2_id) });
				_patch_child_end();
				_scope($scope2_id, { _: _scope_with_id($scope1_id) }, "__tests__/template.marko", "2:4");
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
		input_p: (!$sg__input_p || $ui__input_show || $input_p__closures) && input.p,
		input_label: (!$sg__input_label || $ui__input_show || $input_label__closures) && input.label,
		"ClosureScopes:input_label/7": $wi__input_label && $input_label__closures,
		"ClosureScopes:input_p/6": $wi__input_p && $input_p__closures
	}, "__tests__/template.marko", 0, {
		input_p: ["input.p"],
		input_label: ["input.label"]
	}) || (_filled_guard($scope0_reason, 1) && (!$sg__input_p || $ui__input_show || $input_p__closures) && _patch_write($scope0_id, "PatchMarkedWrite:input_p", input.p, !$sg__input_p) && _patch_subscribers($scope0_id, "__tests__/template.marko_0_input_p#4/subscribers", "input_p"), _filled_guard($scope0_reason, 2) && (!$sg__input_label || $ui__input_show || $input_label__closures) && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label, !$sg__input_label) && _patch_subscribers($scope0_id, "__tests__/template.marko_0_input_label#5/subscribers", "input_label"));
}, 1);
