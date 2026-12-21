// tags/pick.marko
const $template$2 = "<!><!><!>";
const $walks$2 = "b%c";
const $setup$2 = [[]];
_shells({ "__tests__/tags/pick.marko": "__tests__/tags/pick.marko;b%;<!><!><!>" });
var pick_default = _template("__tests__/tags/pick.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_dynamic_tag($scope0_id, "#text/0", input.content, {}, 2, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
	_scope($scope0_id, {}, "__tests__/tags/pick.marko", 0);
});

// tags/rows.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = [[]];
_shells({
	"__tests__/tags/rows.marko/content#4": "__tests__/tags/rows.marko/content#4",
	"__tests__/tags/rows.marko/content#1": "__tests__/tags/rows.marko/content#1",
	"__tests__/tags/rows.marko": "__tests__/tags/rows.marko;b%;<!><!><!>",
	"__tests__/tags/rows.marko/shell#6": [[
		[],
		["__tests__/tags/rows.marko/effect#3"],
		["#childScope/2>", $setup$2],
		["#childScope/4>", [[""]]]
	], `;${/*@__PURE__*/ ((_w0) => `b%b%b/${_w0}&%0&b D l`)("b%c")};${/*@__PURE__*/ ((_w0) => `<!><!><!>${_w0}<!><button class=box> </button>`)($template$2)}`],
	"__tests__/tags/rows.marko/shell#8": "__tests__/tags/rows.marko/shell#8;D ;<u> </u>",
	"__tests__/tags/rows.marko/shell#9": "__tests__/tags/rows.marko/shell#9,<s>first</s>"
});
_stateful_return("__tests__/tags/rows.marko/content#5");
var rows_default = _template("__tests__/tags/rows.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_items = _client_guard($scope0_reason, 0), $ui__input_items = _unfilled_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const A = { content: _content_resume("__tests__/tags/rows.marko/content#1", () => {
		const $scope1_id = _scope_id();
		_scope_reason();
		_html("<b>A</b>");
	}, $scope0_id) };
	const B = { content: _content_resume("__tests__/tags/rows.marko/content#4", () => {
		const $scope3_id = _scope_id();
		_scope_reason();
		_html("<i>B</i>");
	}, $scope0_id) };
	_for_of(input.items, (item) => {
		const $scope2_id = _scope_id();
		_for_of(item.id.split(""), (ch) => {
			const $scope5_id = _scope_id();
			_html(`<u>${_text_mark($scope5_id, "#text/0", ch, 0, 0, 0)}</u>`);
			_scope($scope5_id, {}, "__tests__/tags/rows.marko", "4:4");
		}, 0, $scope2_id, "#text/0", 1, 1, 1, 0, 0, "__tests__/tags/rows.marko/shell#8", $scope0_reason, 0);
		_dynamic_tag($scope2_id, "#text/1", item.id < "b" ? A : B, {}, 2, 0, 0, 0, $scope0_reason, 0);
		_set_scope_reason(0);
		const $childScope = _peek_scope_id($scope2_id, "#childScope/2", 1);
		pick_default({ content: item.id < "b" ? A : B });
		_patch_child_end();
		_if(() => {
			if (item.id === "a") {
				const $scope6_id = _scope_id();
				_html("<s>first</s>");
				return 0;
			}
		}, $scope2_id, "#text/3", 1, 0, 1, 0, 0, ["__tests__/tags/rows.marko/shell#9"], $scope0_reason, 0);
		const Box = { content: _content("__tests__/tags/rows.marko/content#5", () => {
			const $scope4_id = _scope_id();
			_scope_reason();
			let v = item.id;
			const $return = v;
			const $valueChange2 = _patch_bind($scope4_id, "PatchWrite:#TagVariableChange", _resume_scoped(function(x) {
				v = item.id + x;
			}, "__tests__/tags/rows.marko/fn/$valueChange#0", $scope4_id) || void 0, $scope0_reason, 0);
			_patch_let($scope4_id, "__tests__/tags/rows.marko/fill/v#7", v);
			_scope($scope4_id, {
				_: _scope_with_id($scope2_id),
				"#TagVariableChange": $valueChange2
			}, "__tests__/tags/rows.marko", "8:4");
			_resume_branch($scope4_id);
			return $return;
		}, $scope2_id) };
		const $childScope2 = _peek_scope_id($scope2_id, "#childScope/4", 2, 1);
		let box = Box.content({});
		_var($scope2_id, "#scopeOffset/5", $childScope2, "__tests__/tags/rows.marko/var/box#2");
		_patch_child_end();
		_html(`<button class=box>${_text_mark($scope2_id, "#text/7", box)}</button>${_el_mark($scope2_id, "#button/6")}`);
		_script($scope2_id, "__tests__/tags/rows.marko/effect#3");
		!$cg__input_items && _unfilled_if() && _patch_write($scope0_id, "PatchWrite:A", A);
		!$cg__input_items && _unfilled_if() && _patch_write($scope0_id, "PatchWrite:B", B);
		_scope($scope2_id, {
			"#LoopKey": item?.id,
			_: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id),
			"#childScope/2": _existing_scope($childScope),
			"#childScope/4": _existing_scope($childScope2)
		}, "__tests__/tags/rows.marko", "3:2", { "#LoopKey": ["item.id", "3:6"] });
	}, "id", $scope0_id, "#text/0", 1, 1, 1, 0, 0, "__tests__/tags/rows.marko/shell#6", $scope0_reason, 0);
	$ui__input_items && _patch_write($scope0_id, "PatchWrite:A", A, 1);
	$ui__input_items && _patch_write($scope0_id, "PatchWrite:B", B, 1);
	_scope($scope0_id, {
		A: $ui__input_items && A,
		B: $ui__input_items && B
	}, "__tests__/tags/rows.marko", 0, {
		A: "1:9",
		B: "2:9"
	});
});

// template.marko
const $template = /*@__PURE__*/ ((_w0, _w1) => `<button class=add>+</button>${_w0}${_w1}<!>`)($template$1, $template$1);
const $walks = /*@__PURE__*/ ((_w0, _w1) => ` b/${_w0}&/${_w1}&b`)("b%c", "b%c");
const $setup = [
	[],
	["__tests__/template.marko/effect#0"],
	["#childScope/1>", $setup$1],
	["#childScope/2>", $setup$1]
];
_shells({ "__tests__/template.marko": [$setup, `;${((_w0, _w1) => ` b/${_w0}&/${_w1}&b`)("b%c", "b%c")};${((_w0, _w1) => `<button class=add>+</button>${_w0}${_w1}<!>`)($template$1, $template$1)}`] });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let list = [{ id: "x" }];
	_html(`<button class=add>+</button>${_el_mark($scope0_id, "#button/0")}`);
	_set_scope_reason(2);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/1", 0);
	rows_default({ items: list });
	_patch_child_end();
	_set_scope_reason(_updates_from($scope0_reason, 0) << 1);
	const $childScope2 = _peek_scope_id($scope0_id, "#childScope/2", 1);
	rows_default({ items: input.items });
	_patch_child_end();
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_patch_let($scope0_id, "__tests__/template.marko/fill/list#1", list);
	_scope($scope0_id, {
		list,
		"#childScope/1": _existing_scope($childScope),
		"#childScope/2": _existing_scope($childScope2)
	}, "__tests__/template.marko", 0, { list: "1:6" });
}, 1);
