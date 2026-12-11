// tags/show-await.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = [[["PatchAwaitBody:#text/0", "__tests__/tags/show-await.marko_1*content"]]];
_shells({
	"__tests__/tags/show-await.marko_1*content": "__tests__/tags/show-await.marko_1*content;D%c%c%c%;<p><!>|<!>|<!>|<!></p>",
	"__tests__/tags/show-await.marko": [$setup$1, ";b%;<!><!><!>"]
});
var show_await_default = _template("__tests__/tags/show-await.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_c = _client_guard($scope0_reason, 2), $cg__input_label = _client_guard($scope0_reason, 3);
	const $scope0_id = _scope_id();
	const $input_c__closures = new Set();
	const $input_label__closures = new Set();
	_await($scope0_id, "#text/0", input.promise, (x) => {
		const $scope1_id = _scope_id();
		let m = input.c;
		_html(`<p>${_text_mark($scope1_id, "#text/0", input.label, _write_guard($scope0_reason, 3), $scope0_reason, 3)}|${_text_mark($scope1_id, "#text/1", m, 2, $cg__input_c << 1, 0)}|${_text_mark($scope1_id, "#text/2", input.c, _write_guard($scope0_reason, 2) * 2, $scope0_reason, 2)}|${_text_mark($scope1_id, "#text/3", x, _write_guard($scope0_reason, 1) * 2, $scope0_reason, 1)}</p>`);
		_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope1_id, "__tests__/tags/show-await.marko_1_input_c#0:4/subscribe", $cg__input_c);
		_unfilled_if($scope0_reason, 3) && _patch_subscribe($scope1_id, "__tests__/tags/show-await.marko_1_input_label#0:5/subscribe", $cg__input_label);
		_subscribe(_unfilled_if($scope0_reason, 3) && $input_label__closures, _subscribe(_unfilled_if($scope0_reason, 2) && $input_c__closures, _scope($scope1_id, {}, "__tests__/tags/show-await.marko", "1:2"), $cg__input_c && "__tests__/tags/show-await.marko_1_input_c#0:4/subscribe"), $cg__input_label && "__tests__/tags/show-await.marko_1_input_label#0:5/subscribe");
	}, 1, 0, 1, 0, $scope0_reason, 1);
	_scope($scope0_id, {
		"ClosureScopes:input_c/6": _write_if($scope0_reason, 2) && _unfilled_if($scope0_reason, 2) && $input_c__closures,
		"ClosureScopes:input_label/7": _write_if($scope0_reason, 3) && _unfilled_if($scope0_reason, 3) && $input_label__closures
	}, "__tests__/tags/show-await.marko", 0);
});

// template.marko
const $template = "<button class=open>pend</button><button class=settle>settle</button><button class=bump> </button><!><!>";
const $walks = " b b D l%c";
const $setup = [[], ["__tests__/template.marko_0"]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko_0; b b D l%;<button class=open>pend</button><button class=settle>settle</button><button class=bump> </button><!><!>",
	"__tests__/template.marko_1*shell": [[
		["__tests__/template.marko_1_p#0:10/setup", "__tests__/template.marko_1_c#0:12/setup"],
		[],
		["#childScope/0>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c")};${/*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1)}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_show = _write_if($scope0_reason, 1), $ui__input_show = _unfilled_if($scope0_reason, 1), $fg__input_label = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	let p = input.promise;
	let resolve = void 0;
	let c = "c0";
	_html(`<button class=open>pend</button>${_el_mark($scope0_id, "#button/0")}<button${_attr("disabled", !resolve)} class=settle>settle</button>${_el_mark($scope0_id, "#button/1")}<button class=bump>${_text_mark($scope0_id, "#text/3", c)}</button>${_el_mark($scope0_id, "#button/2")}`);
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_set_scope_reason(46 | _updates_from($scope0_reason, 2) << 7);
			const $childScope = _peek_scope_id($scope1_id, "#childScope/0", 0);
			show_await_default({
				promise: p,
				c,
				label: input.label
			});
			_patch_child_end();
			_client_guard($scope0_reason, 2) && _patch_render($scope1_id, "__tests__/template.marko_1_input_label#0:9/setup");
			_scope($scope1_id, {
				_: _scope_with_id($scope0_id),
				"#childScope/0": _existing_scope($childScope)
			}, "__tests__/template.marko", "7:2");
			return 0;
		}
	}, $scope0_id, "#text/4", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["__tests__/template.marko_1*shell"], $scope0_reason, 1);
	_script($scope0_id, "__tests__/template.marko_0");
	$fg__input_label && _client_guard($scope0_reason, 1) && _patch_render($scope0_id, "__tests__/template.marko_1_input_label#0:9/setup", "input_label");
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "__tests__/template.marko_0_p#10/fill", p);
	_patch_let($scope0_id, "__tests__/template.marko_0_resolve#11/fill", resolve);
	_patch_let($scope0_id, "__tests__/template.marko_0_c#12/fill", c);
	_scope($scope0_id, {
		input_label: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 2)) && input.label,
		p: $wi__input_show && p,
		resolve,
		c
	}, "__tests__/template.marko", 0, {
		input_label: ["input.label"],
		p: "1:6",
		resolve: "2:6",
		c: "3:6"
	}) || $fg__input_label && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label, !_server_guard($scope0_reason, 2));
}, 1);
