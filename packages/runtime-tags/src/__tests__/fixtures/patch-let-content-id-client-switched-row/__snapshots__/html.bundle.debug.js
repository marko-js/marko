// tags/card.marko
const $template$1 = "<button>switch</button><!><!><!>";
const $walks$1 = " b%b%c";
const $setup$1 = [[], ["__tests__/tags/card.marko/effect#0"]];
_shells({
	"__tests__/tags/card.marko/content#1": "__tests__/tags/card.marko/content#1",
	"__tests__/tags/card.marko": "__tests__/tags/card.marko !__tests__/tags/card.marko/effect#0; b%b%;<button>switch</button><!><!><!>"
});
var card_default = _template("__tests__/tags/card.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_content = _client_guard($scope0_reason, 0), $cr__input_content = _client_renders($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const Other = { content: _content_resume("__tests__/tags/card.marko/content#1", () => {
		const $scope1_id = _scope_id();
		_scope_reason();
		_html("<b>other</b>");
	}, $scope0_id) };
	let c = input.content;
	_html(`<button>switch</button>${_el_mark($scope0_id, "#button/0")}`);
	_dynamic_tag($scope0_id, "#text/1", $cr__input_content ? 0 : c, {}, 2, 0, 0, 1, $cg__input_content << 1, 0, 1);
	_dynamic_tag($scope0_id, "#text/2", $cr__input_content ? 0 : c, {}, 10, 0, 0, 1, $cg__input_content << 1, 0, 1);
	_script($scope0_id, "__tests__/tags/card.marko/effect#0");
	_patch_write($scope0_id, "PatchWrite:Other", Other, 1);
	_scope($scope0_id, { Other }, "__tests__/tags/card.marko", 0, { Other: "1:9" });
});

// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = [[]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko;b%;<!><!><!>",
	"__tests__/template.marko/shell#3": [[
		[],
		[],
		["#childScope/0>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&b`)($walks$1)};${/*@__PURE__*/ ((_w0) => `${_w0}<!>`)($template$1)}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_label = _write_guard($scope0_reason, 2), $wg__input_show = _write_guard($scope0_reason, 1), $ui__input_rows = _unfilled_if($scope0_reason, 0), $sg__input_show = _server_guard($scope0_reason, 1), $sg__input_label = _server_guard($scope0_reason, 2), $wi__input_label = _write_if($scope0_reason, 2), $wi__input_show = _write_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	let $input_label__closures;
	let $input_show__closures;
	_for_of(input.rows, (row) => {
		const $scope1_id = _scope_id();
		$input_label__closures ||= new Set();
		$input_show__closures ||= new Set();
		_set_scope_reason(0);
		const $childScope = _peek_scope_id($scope1_id, "#childScope/0", 0);
		card_default({ content: _content_resume("__tests__/template.marko/content#0", () => {
			const $scope2_reason = _scope_reason();
			const $scope2_id = _scope_id();
			_if(() => {
				if (input.show) {
					const $scope3_id = _scope_id();
					const uid = _id("uid");
					_html(`<input${_attr("id", uid)}><label${_attr("for", uid)}>${_text_mark($scope3_id, "#text/2", input.label, $wg__input_label)}</label>`);
					_client_guard($scope0_reason, 2) && _patch_render($scope3_id, "__tests__/template.marko/subscribe/input_label#2");
					_subscribe($wi__input_label && $input_label__closures, _scope($scope3_id, { _: _scope_with_id($scope2_id) }, "__tests__/template.marko", "3:6"), "__tests__/template.marko/subscribe/input_label#2", $wg__input_label);
					return 0;
				}
			}, $scope2_id, "#text/0", $wg__input_show, $wg__input_show);
			_client_guard($scope0_reason, 1) && _patch_render($scope2_id, "__tests__/template.marko/subscribe/input_show#1");
			_subscribe($wi__input_show && $input_show__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }, "__tests__/template.marko", "2:4"), "__tests__/template.marko/subscribe/input_show#1", $wg__input_show);
		}, $scope1_id) });
		_patch_child_end();
		_scope($scope1_id, {
			_: _scope_with_id($scope0_id),
			"#childScope/0": _existing_scope($childScope)
		}, "__tests__/template.marko", "1:2");
	}, "id", $scope0_id, "#text/0", 1, 1, 1, 0, 0, "__tests__/template.marko/shell#3", $scope0_reason, 0);
	_scope($scope0_id, {
		input_show: (!$sg__input_show || $ui__input_rows || $input_show__closures) && input.show,
		input_label: (!$sg__input_label || $ui__input_rows || $input_label__closures) && input.label,
		"ClosureScopes:input_label/7": $wi__input_label && $input_label__closures,
		"ClosureScopes:input_show/6": $wi__input_show && $input_show__closures
	}, "__tests__/template.marko", 0, {
		input_show: ["input.show"],
		input_label: ["input.label"]
	}) || (_filled_guard($scope0_reason, 1) && (!$sg__input_show || $ui__input_rows || $input_show__closures) && _patch_write($scope0_id, "PatchMarkedWrite:input_show", input.show, !$sg__input_show) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_show#4", "input_show"), _filled_guard($scope0_reason, 2) && (!$sg__input_label || $ui__input_rows || $input_label__closures) && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label, !$sg__input_label) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_label#5", "input_label"));
}, 1);
