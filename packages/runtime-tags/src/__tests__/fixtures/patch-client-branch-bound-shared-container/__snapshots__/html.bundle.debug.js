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
	_dynamic_tag($scope0_id, "#text/1", _client_renders($scope0_reason, 0) ? 0 : c, {}, 2, 0, 0, 1, _client_guard($scope0_reason, 0) << 1, 0, 1);
	_html("</section>");
	_script($scope0_id, "__tests__/tags/card.marko/effect#0");
	_scope($scope0_id, {}, "__tests__/tags/card.marko", 0);
});

// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = [[]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko;b%;<!><!><!>",
	"__tests__/template.marko/shell#7": [[
		[],
		[],
		["#childScope/0>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks$1)};${$template$1}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_label = _write_guard($scope0_reason, 1), $ui__input_show = _unfilled_if($scope0_reason, 0), $wg__input_tag = _write_guard($scope0_reason, 2), $wi__input_tag = _write_if($scope0_reason, 2), $sg__input_label = _server_guard($scope0_reason, 1), $sg__input_tag = _server_guard($scope0_reason, 2), $wi__input_label = _write_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	let $input_label__closures;
	let $input_tag__closures;
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			$input_label__closures ||= new Set();
			$input_tag__closures ||= new Set();
			_set_scope_reason(0);
			const $childScope = _peek_scope_id($scope1_id, "#childScope/0", 4);
			card_default({ content: _content_resume("__tests__/template.marko/content#0", () => {
				_scope_reason();
				const $scope2_id = _scope_id();
				const A = { content: _content_resume("__tests__/template.marko/content#1", () => {
					const $scope3_id = _scope_id();
					const $scope3_reason = _scope_reason();
					_html(`<b>${_text_mark($scope3_id, "#text/0", input.label, $wg__input_label)}</b>`);
					_client_guard($scope0_reason, 1) && _patch_render($scope3_id, "__tests__/template.marko/subscribe/input_label#2");
					_subscribe($wi__input_label && $input_label__closures, _scope($scope3_id, { _: _scope_with_id($scope2_id) }, "__tests__/template.marko", "1:23"), "__tests__/template.marko/subscribe/input_label#2", $wg__input_label);
				}, $scope2_id) };
				_set_scope_reason(0);
				_patch_child(1, "#childScope/0");
				card_default({ content: _content_resume("__tests__/template.marko/content#3", () => {
					const $scope4_reason = _scope_reason();
					const $scope4_id = _scope_id();
					_dynamic_tag($scope4_id, "#text/0", _client_renders($scope0_reason, 2) ? 0 : input.tag, { content: A }, 0, 0, 0, $wg__input_tag);
					_subscribe($wi__input_tag && $input_tag__closures, _scope($scope4_id, { _: _scope_with_id($scope2_id) }, "__tests__/template.marko", "1:63"), "__tests__/template.marko/subscribe/input_tag#4", $wg__input_tag);
				}, $scope2_id) });
				_patch_child_end();
				_set_scope_reason(0);
				_patch_child(3, "#childScope/1");
				card_default({ content: _content_resume("__tests__/template.marko/content#5", () => {
					const $scope5_reason = _scope_reason();
					const $scope5_id = _scope_id();
					_dynamic_tag($scope5_id, "#text/0", _client_renders($scope0_reason, 2) ? 0 : input.tag, { content: A }, 16, 0, 0, $wg__input_tag);
					_subscribe($wi__input_tag && $input_tag__closures, _scope($scope5_id, {
						_: _scope_with_id($scope2_id),
						"ClosureSignalIndex:input_tag/7": $wi__input_tag && 1
					}, "__tests__/template.marko", "1:101"), "__tests__/template.marko/subscribe/input_tag#6", $wg__input_tag);
				}, $scope2_id) });
				_patch_child_end();
				_scope($scope2_id, {
					A,
					_: _scope_with_id($scope1_id)
				}, "__tests__/template.marko", "1:17", { A: "1:30" });
			}, $scope1_id) });
			_patch_child_end();
			_scope($scope1_id, {
				_: _scope_with_id($scope0_id),
				"#childScope/0": _existing_scope($childScope)
			}, "__tests__/template.marko", "1:2");
			return 0;
		}
	}, $scope0_id, "#text/0", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["__tests__/template.marko/shell#7"], $scope0_reason, 0);
	_scope($scope0_id, {
		input_label: (!$sg__input_label || $ui__input_show || $input_label__closures) && input.label,
		input_tag: (!$sg__input_tag || $ui__input_show || $input_tag__closures) && input.tag,
		"ClosureScopes:input_label/6": $wi__input_label && $input_label__closures,
		"ClosureScopes:input_tag/7": $wi__input_tag && $input_tag__closures
	}, "__tests__/template.marko", 0, {
		input_label: ["input.label"],
		input_tag: ["input.tag"]
	}) || (_filled_guard($scope0_reason, 1) && (!$sg__input_label || $ui__input_show || $input_label__closures) && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label, !$sg__input_label) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_label#8", "input_label"), _filled_guard($scope0_reason, 2) && (!$sg__input_tag || $ui__input_show || $input_tag__closures) && _patch_write($scope0_id, "PatchMarkedWrite:input_tag", input.tag, !$sg__input_tag) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_tag#9", "input_tag"));
}, 1);
