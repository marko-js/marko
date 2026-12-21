// tags/card.marko
const $template$1 = "<section><button>clear</button><!><!></section>";
const $walks$1 = "D b%b%l";
const $setup$1 = [[], ["__tests__/tags/card.marko/effect#0"]];
_shells({ "__tests__/tags/card.marko": "__tests__/tags/card.marko !__tests__/tags/card.marko/effect#0;D b%b%;<section><button>clear</button><!><!></section>" });
var card_default = _template("__tests__/tags/card.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_content = _client_guard($scope0_reason, 0), $cr__input_content = _client_renders($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let c = input.content;
	_html(`<section><button>clear</button>${_el_mark($scope0_id, "#button/0")}`);
	_dynamic_tag($scope0_id, "#text/1", $cr__input_content ? 0 : c, {}, 2, 0, 0, 1, $cg__input_content << 1, 0, 1);
	_dynamic_tag($scope0_id, "#text/2", $cr__input_content ? 0 : c, {}, 10, 0, 0, 1, $cg__input_content << 1, 0, 1);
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
	"__tests__/template.marko/shell#4": [[
		[],
		[],
		["#childScope/0>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks$1)};${$template$1}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $sg__input_tag = _server_guard($scope0_reason, 1), $wi__input_tag = _write_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	let $input_tag__closures;
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			$input_tag__closures ||= new Set();
			_set_scope_reason(0);
			const $childScope = _peek_scope_id($scope1_id, "#childScope/0", 1);
			card_default({ content: _content_resume("__tests__/template.marko/content#1", () => {
				const $scope2_reason = _scope_reason();
				const $scope2_id = _scope_id();
				_html(`<div></div>${_el_mark($scope2_id, "#div/0")}`);
				_dynamic_tag($scope2_id, "#text/1", input.tag, { onClick: _bind_resume(function() {
					((el) => el())(_el_read_error).id = "x";
				}, "__tests__/template.marko/fn/$onClick#0", $scope2_id) }, 0, _content_resume("__tests__/template.marko/content#3", () => {
					const $scope3_id = _scope_id();
					_scope_reason();
					_html("x");
				}, $scope2_id), 0, _write_guard($scope0_reason, 1));
				_client_guard($scope0_reason, 1) && _patch_render($scope2_id, "__tests__/template.marko/subscribe/input_tag#2");
				_subscribe($wi__input_tag && $input_tag__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }, "__tests__/template.marko", "2:4"), "__tests__/template.marko/subscribe/input_tag#2");
			}, $scope1_id) });
			_patch_child_end();
			_scope($scope1_id, {
				_: _scope_with_id($scope0_id),
				"#childScope/0": _existing_scope($childScope)
			}, "__tests__/template.marko", "1:2");
			return 0;
		}
	}, $scope0_id, "#text/0", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["__tests__/template.marko/shell#4"], $scope0_reason, 0);
	_scope($scope0_id, {
		input_tag: (!$sg__input_tag || _unfilled_if($scope0_reason, 0) || $input_tag__closures) && input.tag,
		"ClosureScopes:input_tag/5": $wi__input_tag && $input_tag__closures
	}, "__tests__/template.marko", 0, { input_tag: ["input.tag"] }) || _filled_guard($scope0_reason, 1) && (!$sg__input_tag || _unfilled_if($scope0_reason, 0) || $input_tag__closures) && _patch_write($scope0_id, "PatchMarkedWrite:input_tag", input.tag, !$sg__input_tag) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_tag#5", "input_tag");
}, 1);
