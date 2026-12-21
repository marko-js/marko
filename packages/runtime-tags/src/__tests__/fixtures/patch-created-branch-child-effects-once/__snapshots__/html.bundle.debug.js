// tags/inner.marko
const $template$3 = "<span>inner</span>";
const $walks$3 = "b";
const $setup$3 = [[], ["__tests__/tags/inner.marko/effect#0"]];
_shells({ "__tests__/tags/inner.marko": "__tests__/tags/inner.marko !__tests__/tags/inner.marko/effect#0,<span>inner</span>" });
var inner_default = _template("__tests__/tags/inner.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_html("<span>inner</span>");
	_script($scope0_id, "__tests__/tags/inner.marko/effect#0", 0);
});

// tags/outer.marko
const $template$2 = $template$3;
const $walks$2 = /*@__PURE__*/ ((_w0) => `/${_w0}&`)("b");
const $setup$2 = [
	[],
	["__tests__/tags/outer.marko/effect#0"],
	["#childScope/0>", $setup$3]
];
_shells({ "__tests__/tags/outer.marko": [$setup$2, `;${((_w0) => `/${_w0}&`)("b")};${$template$3}`] });
var outer_default = _template("__tests__/tags/outer.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	inner_default({});
	_patch_child_end();
	_script($scope0_id, "__tests__/tags/outer.marko/effect#0", 0);
	_scope($scope0_id, { "#childScope/0": _existing_scope($childScope) }, "__tests__/tags/outer.marko", 0);
});

// tags/wrap.marko
const $template$1 = "<div><!></div>";
const $walks$1 = "D%l";
const $setup$1 = [[]];
_shells({ "__tests__/tags/wrap.marko": "__tests__/tags/wrap.marko;D%;<div><!></div>" });
var wrap_default = _template("__tests__/tags/wrap.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html("<div>");
	_dynamic_tag($scope0_id, "#text/0", input.body, {}, 2, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
	_html("</div>");
	_scope($scope0_id, {}, "__tests__/tags/wrap.marko", 0);
});

// template.marko
const $Body_content__walks = "b";
const $Body_content__template = "<b>define</b>";
const $template = "<button> </button><!><!>";
const $walks = " D l%c";
const $setup = [[], ["__tests__/template.marko/effect#0"]];
_shells({
	"__tests__/template.marko/content#6": [[
		[],
		["__tests__/template.marko/effect#7"],
		["#childScope/0>", $setup$3]
	]],
	"__tests__/template.marko/content#3": "__tests__/template.marko/content#3 !__tests__/template.marko/effect#4;b%;<em>content</em><!><!>",
	"__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#0; D l%;<button> </button><!><!>",
	"__tests__/template.marko/shell#16": [[
		["__tests__/template.marko/setup/count#20"],
		["__tests__/template.marko/effect#2"],
		["#childScope/0>", $setup$2],
		["#childScope/1>", [[], ["__tests__/template.marko/effect#10"]]],
		["#childScope/4>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0, _w1, _w2) => `/${_w0}&/${_w1}&%b%b/${_w2}&%c`)($walks$2, $Body_content__walks, "D%l")};${/*@__PURE__*/ ((_w0, _w1, _w2) => `${_w0}${_w1}<!><!>${_w2}<!><!>`)($template$2, $Body_content__template, $template$1)}`],
	"__tests__/template.marko/shell#22": "__tests__/template.marko/shell#22;D ;<i> </i>",
	"__tests__/template.marko/shell#23": "__tests__/template.marko/shell#23 !__tests__/template.marko/effect#12,<u>nested</u>",
	"__tests__/template.marko/shell#24": "__tests__/template.marko/shell#24,",
	"__tests__/template.marko/shell#25": "__tests__/template.marko/shell#25,"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_items = _write_guard($scope0_reason, 4), $sg__input_items = _server_guard($scope0_reason, 4), $cg__input_items = _client_guard($scope0_reason, 4), $ui__input_show = _unfilled_if($scope0_reason, 3), $wi__input_show = _write_if($scope0_reason, 3), $ui__input_show__OR__input_tag = _unfilled_if($scope0_reason, 1), $fg__input_items4 = _filled_guard($scope0_reason, 4), $fg__input_nested = _filled_guard($scope0_reason, 5), $cg__input_show = _client_guard($scope0_reason, 3), $fg__input_tag = _filled_guard($scope0_reason, 6), $wi__input_items = _write_if($scope0_reason, 4);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	let $input_items__closures;
	let count = 0;
	_html(`<button>${_text_mark($scope0_id, "#text/1", count)}</button>${_el_mark($scope0_id, "#button/0")}`);
	const Body = { content: _content("__tests__/template.marko/content#9", () => {
		const $scope4_id = _scope_id();
		_scope_reason();
		_html("<b>define</b>");
		_script($scope4_id, "__tests__/template.marko/effect#10", 0);
	}, $scope0_id) };
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			$input_items__closures ||= new Set();
			const $childScope = _peek_scope_id($scope1_id, "#childScope/0", 0);
			outer_default({});
			_patch_child_end();
			const $childScope2 = _peek_scope_id($scope1_id, "#childScope/1", 1);
			Body.content({});
			_patch_child_end();
			_for_of(input.items, (item) => {
				const $scope5_id = _scope_id(), $fg__input_items = _filled_guard($scope0_reason, 4);
				$fg__input_items && _patch_write($scope5_id, "PatchMarkedWrite:item", item, !$sg__input_items);
				_html(`<i>${_text_mark($scope5_id, "#text/0", item, $wg__input_items, $scope0_reason, 4)}</i>`);
				_script($scope5_id, "__tests__/template.marko/effect/item#11", $wg__input_items, $fg__input_items);
				_scope($scope5_id, { item }, "__tests__/template.marko", "11:4", { item: "11:8" });
			}, 0, $scope1_id, "#text/2", 1, 1, 1, 0, 0, "__tests__/template.marko/shell#22", $scope0_reason, 4);
			_if(() => {
				if (input.nested) {
					const $scope6_id = _scope_id();
					_html("<u>nested</u>");
					_script($scope6_id, "__tests__/template.marko/effect#12", 0);
					_write_if($scope0_reason, 5) && _scope($scope6_id, {}, "__tests__/template.marko", "15:4");
					return 0;
				}
			}, $scope1_id, "#text/3", 1, _write_guard($scope0_reason, 5), 1, 0, 0, ["__tests__/template.marko/shell#23"], $scope0_reason, 5);
			_set_scope_reason(0);
			const $childScope3 = _peek_scope_id($scope1_id, "#childScope/4", 2);
			wrap_default({ body: attrTag({ content: _content("__tests__/template.marko/content#3", () => {
				const $scope2_reason = _scope_reason();
				const $scope2_id = _scope_id();
				_html("<em>content</em>");
				_for_of(input.items, (item) => {
					const $scope7_id = _scope_id(), $fg__input_items2 = _filled_guard($scope0_reason, 4);
					$fg__input_items2 && _patch_write($scope7_id, "PatchMarkedWrite:item", item, !$sg__input_items);
					_script($scope7_id, "__tests__/template.marko/effect/item#13", 0, $fg__input_items2);
					_scope($scope7_id, { item }, "__tests__/template.marko", "23:8", { item: "23:12" });
				}, 0, $scope2_id, "#text/0", 1, 1, 1, 0, 0, "__tests__/template.marko/shell#24", $scope0_reason, 4);
				_script($scope2_id, "__tests__/template.marko/effect#4");
				$cg__input_items && _patch_render($scope2_id, "__tests__/template.marko/subscribe/input_items#5");
				_subscribe(_unfilled_if($scope0_reason, 4) && $input_items__closures, _scope($scope2_id, { _: _write_if($scope0_reason, 0) && _scope_with_id($scope1_id) }, "__tests__/template.marko", "20:6"), $cg__input_items && "__tests__/template.marko/subscribe/input_items#5");
			}, $scope1_id, 0) }) });
			_patch_child_end();
			_dynamic_tag($scope1_id, "#text/5", input.tag, {}, 34, _content_resume("__tests__/template.marko/content#6", () => {
				const $scope3_id = _scope_id();
				const $scope3_reason = _scope_reason();
				const $childScope4 = _peek_scope_id($scope3_id, "#childScope/0", 3);
				inner_default({});
				_patch_child_end();
				_for_of(input.items, (item) => {
					const $scope8_id = _scope_id(), $fg__input_items3 = _filled_guard($scope0_reason, 4);
					$fg__input_items3 && _patch_write($scope8_id, "PatchMarkedWrite:item", item, !$sg__input_items);
					_script($scope8_id, "__tests__/template.marko/effect/item#14", 0, $fg__input_items3);
					_scope($scope8_id, { item }, "__tests__/template.marko", "31:6", { item: "31:10" });
				}, 0, $scope3_id, "#text/1", 1, 1, 1, 0, 0, "__tests__/template.marko/shell#25", $scope0_reason, 4);
				_script($scope3_id, "__tests__/template.marko/effect#7");
				_unfilled_if($scope0_reason, 4) && _patch_subscribe($scope3_id, "__tests__/template.marko/subscribe/input_items#8", $cg__input_items);
				_subscribe(_unfilled_if($scope0_reason, 4) && $input_items__closures, _scope($scope3_id, {
					_: _write_if($scope0_reason, 2) && _scope_with_id($scope1_id),
					"#childScope/0": _existing_scope($childScope4),
					"ClosureSignalIndex:input_items/10": $wi__input_items && 1
				}, "__tests__/template.marko", "28:6"), $cg__input_items && "__tests__/template.marko/subscribe/input_items#8");
			}, $scope1_id, ($scope) => [$scope && ($scope0_page || _filled_guard($scope0_reason, 4) && _patch_write($scope0_id, "PatchMarkedWrite:input_items", input.items) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_items#21", "input_items"), { input_items: input.items }), $scope && { _: $scope($scope0_id) }]), 0, _write_guard($scope0_reason, 6), $scope0_reason, 6);
			_script($scope1_id, "__tests__/template.marko/effect/count#1");
			_script($scope1_id, "__tests__/template.marko/effect#2");
			$cg__input_items && _patch_render($scope1_id, "__tests__/template.marko/setup/input_items#17");
			_client_guard($scope0_reason, 5) && _patch_render($scope1_id, "__tests__/template.marko/setup/input_nested#18");
			_client_guard($scope0_reason, 6) && _patch_render($scope1_id, "__tests__/template.marko/setup/input_tag#19");
			_scope($scope1_id, {
				_: _scope_with_id($scope0_id),
				"#childScope/0": _existing_scope($childScope),
				"#childScope/1": _existing_scope($childScope2),
				"#childScope/4": _existing_scope($childScope3)
			}, "__tests__/template.marko", "7:2");
			return 0;
		}
	}, $scope0_id, "#text/2", 1, _write_guard($scope0_reason, 3), 1, 0, 0, ["__tests__/template.marko/shell#16"], $scope0_reason, 3);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	$fg__input_items4 && $cg__input_show && _patch_render($scope0_id, "__tests__/template.marko/setup/input_items#17", "input_items");
	$fg__input_nested && $cg__input_show && _patch_render($scope0_id, "__tests__/template.marko/setup/input_nested#18", "input_nested");
	$fg__input_tag && $cg__input_show && _patch_render($scope0_id, "__tests__/template.marko/setup/input_tag#19", "input_tag");
	_patch_let($scope0_id, "__tests__/template.marko/fill/count#15", count);
	_scope($scope0_id, {
		input_items: _write_if($scope0_reason, 1) && ($ui__input_show__OR__input_tag || _unfilled_if($scope0_reason, 4)) && input.items,
		input_nested: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 5)) && input.nested,
		input_tag: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 6)) && input.tag,
		count,
		"ClosureScopes:input_items/10": $wi__input_items && $input_items__closures
	}, "__tests__/template.marko", 0, {
		input_items: ["input.items"],
		input_nested: ["input.nested"],
		input_tag: ["input.tag"],
		count: "1:6"
	}) || ($fg__input_items4 && $ui__input_show__OR__input_tag && _patch_write($scope0_id, "PatchMarkedWrite:input_items", input.items, !$sg__input_items) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_items#21", "input_items"), $fg__input_nested && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_nested", input.nested, !_server_guard($scope0_reason, 5)), $fg__input_tag && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_tag", input.tag, !_server_guard($scope0_reason, 6)));
}, 1);
