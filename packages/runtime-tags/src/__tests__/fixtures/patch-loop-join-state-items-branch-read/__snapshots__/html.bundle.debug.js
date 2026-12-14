// tags/child.marko
const $template$1 = "<!><!><!><!>";
const $walks$1 = "b%b%c";
const $setup$1 = [[]];
_shells({
	"__tests__/tags/child.marko": "__tests__/tags/child.marko;b%b%;<!><!><!><!>",
	"__tests__/tags/child.marko_1*shell": "__tests__/tags/child.marko_1*shell;D ;<i> </i>",
	"__tests__/tags/child.marko_2*shell": "__tests__/tags/child.marko_2*shell;D ;<p> </p>"
});
var child_default = _template("__tests__/tags/child.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_b = _write_if($scope0_reason, 3), $ui__input_show__OR__input_items = _unfilled_if($scope0_reason, 0), $fg__input_b = _filled_guard($scope0_reason, 3);
	const $scope0_id = _scope_id();
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_html(`<i>${_text_mark($scope1_id, "#text/0", input.b, _write_guard($scope0_reason, 3), $scope0_reason, 3)}</i>`);
			_client_guard($scope0_reason, 3) && _patch_render($scope1_id, "__tests__/tags/child.marko_1_input_b#0:5/setup");
			_scope($scope1_id, { _: $wi__input_b && _scope_with_id($scope0_id) }, "__tests__/tags/child.marko", "1:2");
			return 0;
		}
	}, $scope0_id, "#text/0", 1, _write_guard($scope0_reason, 2), 1, 0, 0, ["__tests__/tags/child.marko_1*shell"], $scope0_reason, 2);
	_for_of(input.items, (item) => {
		const $scope2_id = _scope_id(), $fg__input_items = _filled_guard($scope0_reason, 4);
		$fg__input_items && _unfilled_if($scope0_reason, 3) && _patch_write($scope2_id, "PatchMarkedWrite:item", item, !_server_guard($scope0_reason, 4));
		const d = input.b + item;
		_html(`<p>${_text_mark($scope2_id, "#text/0", d, _write_guard($scope0_reason, 1), $scope0_reason, 1)}</p>`);
		_patch_render($scope2_id, "__tests__/tags/child.marko_2_input_b#0:5_item#2/setup", ((_filled_guard($scope0_reason, 3) ? " ^input_b" : "") + ($fg__input_items ? " item" : "")).slice(1), $scope0_reason, 1);
		_scope($scope2_id, {
			item: $wi__input_b && _unfilled_if($scope0_reason, 1) && item,
			_: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id)
		}, "__tests__/tags/child.marko", "4:2", { item: "4:6" });
	}, 0, $scope0_id, "#text/1", 1, 1, 1, 0, 0, "__tests__/tags/child.marko_2*shell", $scope0_reason, 4);
	$fg__input_b && _client_guard($scope0_reason, 2) && _patch_render($scope0_id, "__tests__/tags/child.marko_1_input_b#0:5/setup", "input_b");
	$fg__input_b && _client_guard($scope0_reason, 4) && _patch_render($scope0_id, "__tests__/tags/child.marko_2_input_b#0:5/setup", "input_b");
	_scope($scope0_id, { input_b: _write_if($scope0_reason, 0) && ($ui__input_show__OR__input_items || _unfilled_if($scope0_reason, 1) || _unfilled_if($scope0_reason, 3)) && input.b }, "__tests__/tags/child.marko", 0, { input_b: ["input.b"] }) || $fg__input_b && $ui__input_show__OR__input_items && _patch_write($scope0_id, "PatchMarkedWrite:input_b", input.b, !_server_guard($scope0_reason, 3));
});

// template.marko
const $template = /*@__PURE__*/ ((_w0, _w1) => `<!>${_w0}${_w1}<button class=l>l</button><button class=s>s</button>`)($template$1, $template$1);
const $walks = /*@__PURE__*/ ((_w0, _w1) => `b/${_w0}&/${_w1}& b b`)($walks$1, $walks$1);
const $setup = [
	[],
	["__tests__/template.marko_0"],
	["#childScope/0>", $setup$1],
	["#childScope/1>", $setup$1]
];
_shells({ "__tests__/template.marko": [$setup, `;${((_w0, _w1) => `b/${_w0}&/${_w1}& b b`)($walks$1, $walks$1)};${((_w0, _w1) => `<!>${_w0}${_w1}<button class=l>l</button><button class=s>s</button>`)($template$1, $template$1)}`] });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_b = _updates_from($scope0_reason, 2);
	const $scope0_id = _scope_id();
	let list = ["p", "q"];
	let show = true;
	_set_scope_reason(570 | $uf__input_b << 7);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	child_default({
		b: input.b,
		items: list,
		show
	});
	_patch_child_end();
	_set_scope_reason(_updates_from($scope0_reason, 1) << 1 | _updates_from($scope0_reason, 0) << 3 | _updates_from($scope0_reason, 4) << 5 | $uf__input_b << 7 | _updates_from($scope0_reason, 3) << 9);
	const $childScope2 = _peek_scope_id($scope0_id, "#childScope/1", 1);
	child_default({
		b: input.b,
		items: input.items,
		show: input.show
	});
	_patch_child_end();
	_html(`<button class=l>l</button>${_el_mark($scope0_id, "#button/2")}<button class=s>s</button>${_el_mark($scope0_id, "#button/3")}`);
	_script($scope0_id, "__tests__/template.marko_0");
	_patch_let($scope0_id, "__tests__/template.marko_0_list#9/fill", list);
	_patch_let($scope0_id, "__tests__/template.marko_0_show#10/fill", show);
	_scope($scope0_id, {
		list,
		show,
		"#childScope/0": _existing_scope($childScope),
		"#childScope/1": _existing_scope($childScope2)
	}, "__tests__/template.marko", 0, {
		list: "1:6",
		show: "2:6"
	});
}, 1);
