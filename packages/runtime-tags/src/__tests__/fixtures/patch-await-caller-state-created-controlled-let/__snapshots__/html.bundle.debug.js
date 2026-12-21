// tags/show-await.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = [[["PatchAwaitBody:#text/0", "__tests__/tags/show-await.marko/shell#3"]]];
_shells({
	"__tests__/tags/show-await.marko/shell#3": "__tests__/tags/show-await.marko/shell#3 !__tests__/tags/show-await.marko/effect#1;D l ;<p> </p><button class=g>g</button>",
	"__tests__/tags/show-await.marko": [$setup$1, ";b%;<!><!><!>"]
});
var show_await_default = _template("__tests__/tags/show-await.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 2), $wi__input_label = _write_if($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $input_label__closures = new Set();
	_await($scope0_id, "#text/0", input.promise, (x) => {
		const $scope1_id = _scope_id();
		let a = x;
		let g = a + ":" + input.label;
		_html(`<p>${_text_mark($scope1_id, "#text/0", g)}</p><button class=g>g</button>${_el_mark($scope1_id, "#button/1")}`);
		_script($scope1_id, "__tests__/tags/show-await.marko/effect#1");
		_unfilled_if($scope0_reason, 2) && $cg__input_label && _patch_subscribe($scope1_id, "__tests__/tags/show-await.marko/subscribe/input_label#2");
		_patch_render($scope1_id, "__tests__/tags/show-await.marko/setup/input_label+a#5", _filled_guard($scope0_reason, 2) && "^input_label");
		_filled_guard($scope0_reason, 1) && _patch_let($scope1_id, "__tests__/tags/show-await.marko/fill/a#4", a);
		_subscribe(_unfilled_if($scope0_reason, 2) && $input_label__closures, _scope($scope1_id, {
			a: $wi__input_label && a,
			"TagVariableChange:g": _resume_scoped(function(v) {
				a = v;
			}, "__tests__/tags/show-await.marko/fn/$valueChange#0", $scope1_id) || void 0
		}, "__tests__/tags/show-await.marko", "1:2", {
			a: "2:8",
			"TagVariableChange:g": ["gChange", "3:8"]
		}), $cg__input_label && "__tests__/tags/show-await.marko/subscribe/input_label#2");
	}, 1, 0, 1, $scope0_reason, 1);
	_scope($scope0_id, {
		input_label: input.label,
		"ClosureScopes:input_label/5": $wi__input_label && $input_label__closures
	}, "__tests__/tags/show-await.marko", 0, { input_label: ["input.label"] }) || _filled_guard($scope0_reason, 2) && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label, !_server_guard($scope0_reason, 2));
});

// template.marko
const $template = "<button class=set>set</button><!><!>";
const $walks = " b%c";
const $setup = [[], ["__tests__/template.marko/effect#0"]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#0; b%;<button class=set>set</button><!><!>",
	"__tests__/template.marko/shell#2": [[
		["__tests__/template.marko/setup/l#4"],
		[],
		["#childScope/0>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c")};${/*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1)}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_show = _write_if($scope0_reason, 1), $ui__input_show = _unfilled_if($scope0_reason, 1), $fg__input_promise = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	let l = input.label;
	_html(`<button class=set>set</button>${_el_mark($scope0_id, "#button/0")}`);
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_set_scope_reason(38 | _updates_from($scope0_reason, 2) << 3);
			const $childScope = _peek_scope_id($scope1_id, "#childScope/0", 0);
			show_await_default({
				promise: input.promise,
				label: l
			});
			_patch_child_end();
			_client_guard($scope0_reason, 2) && _patch_render($scope1_id, "__tests__/template.marko/setup/input_promise#3");
			_scope($scope1_id, {
				_: _scope_with_id($scope0_id),
				"#childScope/0": _existing_scope($childScope)
			}, "__tests__/template.marko", "3:2");
			return 0;
		}
	}, $scope0_id, "#text/1", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["__tests__/template.marko/shell#2"], $scope0_reason, 1);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	$fg__input_promise && _client_guard($scope0_reason, 1) && _patch_render($scope0_id, "__tests__/template.marko/setup/input_promise#3", "input_promise");
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "__tests__/template.marko/fill/l#1", l);
	_scope($scope0_id, {
		input_promise: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 2)) && input.promise,
		l: $wi__input_show && l
	}, "__tests__/template.marko", 0, {
		input_promise: ["input.promise"],
		l: "1:6"
	}) || $fg__input_promise && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_promise", input.promise, !_server_guard($scope0_reason, 2));
}, 1);
