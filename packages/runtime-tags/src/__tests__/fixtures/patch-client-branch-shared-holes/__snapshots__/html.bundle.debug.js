// tags/press.marko
const $template$2 = "<button>press</button>";
const $walks$2 = " b";
const $setup$2 = [[]];
_shells({ "__tests__/tags/press.marko": "__tests__/tags/press.marko; ;<button>press</button>" });
var press_default = _template("__tests__/tags/press.marko", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_onPress = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_html(`<button>press</button>${_el_mark($scope0_id, "#button/0")}`);
	_script($scope0_id, "__tests__/tags/press.marko/effect/input_onPress#0", 1, $fg__input_onPress);
	_scope($scope0_id, { input_onPress: input.onPress }, "__tests__/tags/press.marko", 0, { input_onPress: ["input.onPress"] }) || $fg__input_onPress && _patch_write($scope0_id, "PatchMarkedWrite:input_onPress", input.onPress, !_server_guard($scope0_reason, 0));
});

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
	"__tests__/template.marko/shell#14": [[
		[],
		[],
		["#childScope/0>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks$1)};${$template$1}`]
});
function $onClick() {
	console.log("static");
}
_resume("__tests__/template.marko/fn/$onClick#2", $onClick);
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_label = _write_if($scope0_reason, 1), $wg__input_label = _write_guard($scope0_reason, 1), $uf__input_label = _updates_from($scope0_reason, 1), $ui__input_show = _unfilled_if($scope0_reason, 2), $wi__input_flag = _write_if($scope0_reason, 3), $cg__input_label = _client_guard($scope0_reason, 1), $sg__input_label = _server_guard($scope0_reason, 1), $sg__input_flag = _server_guard($scope0_reason, 3), $sg__input_tag = _server_guard($scope0_reason, 4), $fg__input_label = _filled_guard($scope0_reason, 1), $wi__input_tag = _write_if($scope0_reason, 4);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $input_label__closures = new Set();
	let $input_flag__closures;
	let $input_tag__closures;
	let $top2__closures;
	$fg__input_label && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label, !$sg__input_label) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_label#15", "input_label");
	const top = _bind_resume(function() {
		console.log("top", input.label);
	}, "__tests__/template.marko/fn/$top#0", $scope0_id);
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			$input_flag__closures ||= new Set();
			$input_tag__closures ||= new Set();
			$top2__closures ||= new Set();
			_set_scope_reason(0);
			const $childScope2 = _peek_scope_id($scope1_id, "#childScope/0", 5);
			card_default({ content: _content_resume("__tests__/template.marko/content#4", () => {
				const $scope2_reason = _scope_reason();
				const $scope2_id = _scope_id();
				const Note = { content: _content_resume("__tests__/template.marko/content#10", () => {
					const $scope3_id = _scope_id();
					const $scope3_reason = _scope_reason();
					_html(`<i>${_text_mark($scope3_id, "#text/0", input.label, $wg__input_label)}</i>`);
					$cg__input_label && _patch_render($scope3_id, "__tests__/template.marko/subscribe/input_label#11");
					_subscribe($wi__input_label && $input_label__closures, _scope($scope3_id, {
						_: _scope_with_id($scope2_id),
						"ClosureSignalIndex:input_label/8": $wi__input_label && 1
					}, "__tests__/template.marko", "4:6"), "__tests__/template.marko/subscribe/input_label#11", $wg__input_label);
				}, $scope2_id) };
				const h = _bind_resume(function() {
					console.log("h", input.label);
				}, "__tests__/template.marko/fn/$h#1", $scope2_id);
				_dynamic_tag($scope2_id, "#text/0", _client_renders($scope0_reason, 3) ? 0 : input.flag ? Note : "b", { x: 1 }, 0, 0, 0, _write_guard($scope0_reason, 3));
				_html(`<button>own</button>${_el_mark($scope2_id, "#button/1")}`);
				_dynamic_tag($scope2_id, "#text/2", input.tag, { onClick: $onClick }, 8, _content_resume("__tests__/template.marko/content#12", () => {
					const $scope4_id = _scope_id();
					_scope_reason();
					_html("s");
				}, $scope2_id), 0, _write_guard($scope0_reason, 4));
				_dynamic_tag($scope2_id, "#text/3", _client_renders($scope0_reason, 0) ? 0 : input.tag, { onClick: top }, 16, _content_resume("__tests__/template.marko/content#13", () => {
					const $scope5_id = _scope_id();
					_scope_reason();
					_html("t");
				}, $scope2_id), 0, _write_guard($scope0_reason, 0));
				_set_scope_reason(($scope0_page ? $uf__input_label : 0) << 1);
				_patch_child(3, "#childScope/4");
				press_default({ onPress: _resume_scoped(function() {
					console.log("press", input.label);
				}, "__tests__/template.marko/fn/$onPress#3", $scope2_id) });
				_patch_child_end();
				_set_scope_reason($uf__input_label << 1);
				const $childScope = _peek_scope_id($scope2_id, "#childScope/5", 4);
				press_default({ onPress: h });
				_patch_child_end();
				_html(`<span>${_text_mark($scope2_id, "#text/6", typeof h, $wg__input_label)}</span>`);
				_script($scope2_id, "__tests__/template.marko/effect#5");
				$cg__input_label && _patch_render($scope2_id, "__tests__/template.marko/subscribe/input_label#6");
				_client_guard($scope0_reason, 4) && _patch_render($scope2_id, "__tests__/template.marko/subscribe/input_tag#8");
				_patch_render($scope2_id, "__tests__/template.marko/setup/input_tag+top#19", ((_filled_guard($scope0_reason, 4) ? " ^^input_tag" : "") + (_filled_guard($scope0_reason, 1) ? " ^^top" : "")).slice(1), $scope0_reason, 0);
				_subscribe($wi__input_label && $top2__closures, _subscribe($wi__input_tag && $input_tag__closures, _subscribe($wi__input_flag && $input_flag__closures, _subscribe($wi__input_label && $input_label__closures, _scope($scope2_id, {
					Note: $wi__input_flag && Note,
					_: _scope_with_id($scope1_id),
					"#childScope/5": $wi__input_label && _existing_scope($childScope)
				}, "__tests__/template.marko", "3:4", { Note: "4:13" }), "__tests__/template.marko/subscribe/input_label#6"), "__tests__/template.marko/subscribe/input_flag#7"), "__tests__/template.marko/subscribe/input_tag#8"), "__tests__/template.marko/subscribe/top#9");
			}, $scope1_id) });
			_patch_child_end();
			_scope($scope1_id, {
				_: _scope_with_id($scope0_id),
				"#childScope/0": _existing_scope($childScope2)
			}, "__tests__/template.marko", "2:2");
			return 0;
		}
	}, $scope0_id, "#text/0", 1, _write_guard($scope0_reason, 2), 1, 0, 0, ["__tests__/template.marko/shell#14"], $scope0_reason, 2);
	_scope($scope0_id, {
		input_label: input.label,
		input_flag: (!$sg__input_flag || $ui__input_show || $input_flag__closures) && input.flag,
		input_tag: (!$sg__input_tag || $ui__input_show || $input_tag__closures) && input.tag,
		top: (!$sg__input_label || $ui__input_show || $top2__closures) && top,
		"ClosureScopes:input_label/8": $wi__input_label && $input_label__closures,
		"ClosureScopes:input_flag/9": $wi__input_flag && $input_flag__closures,
		"ClosureScopes:input_tag/10": $wi__input_tag && $input_tag__closures,
		"ClosureScopes:top/11": $wi__input_label && $top2__closures
	}, "__tests__/template.marko", 0, {
		input_label: ["input.label"],
		input_flag: ["input.flag"],
		input_tag: ["input.tag"],
		top: "1:8"
	}) || (_filled_guard($scope0_reason, 3) && (!$sg__input_flag || $ui__input_show || $input_flag__closures) && _patch_write($scope0_id, "PatchMarkedWrite:input_flag", input.flag, !$sg__input_flag) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_flag#16", "input_flag"), _filled_guard($scope0_reason, 4) && (!$sg__input_tag || $ui__input_show || $input_tag__closures) && _patch_write($scope0_id, "PatchMarkedWrite:input_tag", input.tag, !$sg__input_tag) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_tag#17", "input_tag"), $fg__input_label && (!$sg__input_label || $ui__input_show || $top2__closures) && _patch_write($scope0_id, "PatchMarkedWrite:top", top, !$sg__input_label) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/top#18", "top"));
}, 1);
