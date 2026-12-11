// tags/show-await.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = [[["PatchAwaitBody:#text/0", "__tests__/tags/show-await.marko_1*content"]]];
_shells({
	"__tests__/tags/show-await.marko_1*content": "__tests__/tags/show-await.marko_1*content;b%;<!><!><!>",
	"__tests__/tags/show-await.marko": [$setup$1, ";b%;<!><!><!>"],
	"__tests__/tags/show-await.marko_2*shell": "__tests__/tags/show-await.marko_2*shell !__tests__/tags/show-await.marko_2; D ;<button class=m> </button>"
});
var show_await_default = _template("__tests__/tags/show-await.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_items = _client_guard($scope0_reason, 2), $wi__input_items = _write_if($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $input_items__closures = new Set();
	_await($scope0_id, "#text/0", input.promise, (x) => {
		const $scope1_id = _scope_id(), $ui__input_items = _unfilled_if($scope0_reason, 2), $fg__input_promise = _filled_guard($scope0_reason, 1);
		$fg__input_promise && $ui__input_items && _patch_write($scope1_id, "PatchMarkedWrite:x", x, !_server_guard($scope0_reason, 1));
		_for_of(input.items, (item) => {
			const $scope2_id = _scope_id(), $fg__input_items = _filled_guard($scope0_reason, 2);
			$fg__input_items && _unfilled_if($scope0_reason, 1) && _patch_write($scope2_id, "PatchMarkedWrite:item", item, !_server_guard($scope0_reason, 2));
			let m = x + item;
			_html(`<button class=m>${_text_mark($scope2_id, "#text/1", m)}</button>${_el_mark($scope2_id, "#button/0")}`);
			_script($scope2_id, "__tests__/tags/show-await.marko_2");
			_patch_render($scope2_id, "__tests__/tags/show-await.marko_2_x#1:2_item#3/setup", ((_filled_guard($scope0_reason, 1) ? " ^x" : "") + ($fg__input_items ? " item" : "")).slice(1), $scope0_reason, 0);
			_filled_guard($scope0_reason, 0) && _patch_let($scope2_id, "__tests__/tags/show-await.marko_2_m#5/fill", m);
			_scope($scope2_id, {
				item: _write_if($scope0_reason, 1) && _unfilled_if($scope0_reason, 0) && item,
				m,
				_: _write_if($scope0_reason, 0) && _scope_with_id($scope1_id)
			}, "__tests__/tags/show-await.marko", "2:4", {
				item: "2:8",
				m: "3:10"
			});
		}, 0, $scope1_id, "#text/0", 1, 1, 1, 0, 0, "__tests__/tags/show-await.marko_2*shell", $scope0_reason, 2);
		$fg__input_promise && $cg__input_items && _patch_render($scope1_id, "__tests__/tags/show-await.marko_2_x#1:2/setup", "x");
		_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope1_id, "__tests__/tags/show-await.marko_1_input_items#0:4/subscribe", $cg__input_items);
		_subscribe($ui__input_items && $input_items__closures, _scope($scope1_id, { x: $wi__input_items && _unfilled_if($scope0_reason, 0) && x }, "__tests__/tags/show-await.marko", "1:2", { x: "1:8" }), $cg__input_items && "__tests__/tags/show-await.marko_1_input_items#0:4/subscribe");
	}, 1, 0, 1, 0, $scope0_reason, 1);
	_scope($scope0_id, { "ClosureScopes:input_items/5": $wi__input_items && _unfilled_if($scope0_reason, 2) && $input_items__closures }, "__tests__/tags/show-await.marko", 0);
});

// template.marko
const $template = "<button class=open>pend</button><button class=settle>settle</button><!><!>";
const $walks = " b b%c";
const $setup = [[], ["__tests__/template.marko_0"]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko_0; b b%;<button class=open>pend</button><button class=settle>settle</button><!><!>",
	"__tests__/template.marko_1*shell": [[
		["__tests__/template.marko_1_p#0:8/setup"],
		[],
		["#childScope/0>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c")};${/*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1)}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_show = _write_if($scope0_reason, 1), $ui__input_show = _unfilled_if($scope0_reason, 1), $fg__input_items = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	let p = input.promise;
	let resolve = void 0;
	_html(`<button class=open>pend</button>${_el_mark($scope0_id, "#button/0")}<button${_attr("disabled", !resolve)} class=settle>settle</button>${_el_mark($scope0_id, "#button/1")}`);
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_set_scope_reason(14 | _updates_from($scope0_reason, 2) << 5);
			const $childScope = _peek_scope_id($scope1_id, "#childScope/0", 0);
			show_await_default({
				promise: p,
				items: input.items
			});
			_patch_child_end();
			_client_guard($scope0_reason, 2) && _patch_render($scope1_id, "__tests__/template.marko_1_input_items#0:7/setup");
			_scope($scope1_id, {
				_: _scope_with_id($scope0_id),
				"#childScope/0": _existing_scope($childScope)
			}, "__tests__/template.marko", "5:2");
			return 0;
		}
	}, $scope0_id, "#text/2", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["__tests__/template.marko_1*shell"], $scope0_reason, 1);
	_script($scope0_id, "__tests__/template.marko_0");
	$fg__input_items && _client_guard($scope0_reason, 1) && _patch_render($scope0_id, "__tests__/template.marko_1_input_items#0:7/setup", "input_items");
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "__tests__/template.marko_0_p#8/fill", p);
	_patch_let($scope0_id, "__tests__/template.marko_0_resolve#9/fill", resolve);
	_scope($scope0_id, {
		input_items: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 2)) && input.items,
		p: $wi__input_show && p,
		resolve
	}, "__tests__/template.marko", 0, {
		input_items: ["input.items"],
		p: "1:6",
		resolve: "2:6"
	}) || $fg__input_items && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_items", input.items, !_server_guard($scope0_reason, 2));
}, 1);
