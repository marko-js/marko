// tags/show-await.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = [[[
	"PatchTryBody:#text/0",
	"__tests__/tags/show-await.marko/shell#4",
	"",
	"__tests__/tags/show-await.marko/content#2"
]]];
_shells({
	"__tests__/tags/show-await.marko/shell#5": "__tests__/tags/show-await.marko/shell#5;b%bD ;<!><!><p> </p>",
	"__tests__/tags/show-await.marko/shell#4": [[[["PatchAwaitBody:#text/0", "__tests__/tags/show-await.marko/shell#5"]]], ";b%;<em>ready</em><!><!>"],
	"__tests__/tags/show-await.marko": [$setup$1, ";b%;<!><!><!>"],
	"__tests__/tags/show-await.marko/shell#6": "__tests__/tags/show-await.marko/shell#6 !__tests__/tags/show-await.marko/effect#3; D lD ;<button class=m> </button><u> </u>"
});
var show_await_default = _template("__tests__/tags/show-await.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_promise = _write_guard($scope0_reason, 1), $cg__input_flag = _client_guard($scope0_reason, 2), $wg__input_flag = _write_guard($scope0_reason, 2), $cg__input_promise = _client_guard($scope0_reason, 1), $wi__input_promise__OR__input_flag = _write_if($scope0_reason, 0), $wi__input_flag = _write_if($scope0_reason, 2), $wi__input_promise = _write_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_flag__closures = new Set();
	const $input_promise__closures = new Set();
	_try($scope0_id, "#text/0", () => {
		const $scope1_reason = _scope_reason();
		const $scope1_id = _scope_id();
		_html("<em>ready</em>");
		_await($scope1_id, "#text/0", input.promise, (x) => {
			const $scope2_id = _scope_id(), $ui__input_flag = _unfilled_if($scope0_reason, 2), $fg__input_promise = _filled_guard($scope0_reason, 1);
			$fg__input_promise && $ui__input_flag && _patch_write($scope2_id, "PatchMarkedWrite:x", x, !_server_guard($scope0_reason, 1));
			_if(() => {
				if (input.flag) {
					const $scope4_id = _scope_id();
					const label = x + "!";
					let m = x;
					_html(`<button class=m>${_text_mark($scope4_id, "#text/1", m)}</button>${_el_mark($scope4_id, "#button/0")}<u>${_text_mark($scope4_id, "#text/2", label, $wg__input_promise, $scope0_reason, 1)}</u>`);
					_script($scope4_id, "__tests__/tags/show-await.marko/effect#3");
					$cg__input_promise && _patch_render($scope4_id, "__tests__/tags/show-await.marko/setup/x#8");
					_filled_guard($scope0_reason, 1) && _patch_let($scope4_id, "__tests__/tags/show-await.marko/fill/m#7", m);
					_scope($scope4_id, {
						m,
						_: $wi__input_promise && _scope_with_id($scope2_id)
					}, "__tests__/tags/show-await.marko", "4:6", { m: "6:12" });
					return 0;
				}
			}, $scope2_id, "#text/0", 1, $wg__input_flag, 1, 0, 0, ["__tests__/tags/show-await.marko/shell#6"], $scope0_reason, 2);
			_html(`<p>${_text_mark($scope2_id, "#text/1", x, $wg__input_promise, $scope0_reason, 1)}</p>`);
			$fg__input_promise && $cg__input_flag && _patch_render($scope2_id, "__tests__/tags/show-await.marko/setup/x#8", "x");
			_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope2_id, "__tests__/tags/show-await.marko/subscribe/input_flag#1", $cg__input_flag);
			_subscribe($ui__input_flag && $input_flag__closures, _scope($scope2_id, { x: $wi__input_flag && ($ui__input_flag || _unfilled_if($scope0_reason, 1)) && x }, "__tests__/tags/show-await.marko", "3:4", { x: "3:10" }), $cg__input_flag && "__tests__/tags/show-await.marko/subscribe/input_flag#1", $wg__input_promise || $wg__input_flag);
			$wg__input_promise || $wg__input_flag || _resume_branch($scope2_id);
		}, 1, 0, 1, $scope0_reason, 1);
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope1_id, "__tests__/tags/show-await.marko/subscribe/input_promise#0", 1);
		$wi__input_promise__OR__input_flag && _subscribe(_unfilled_if($scope0_reason, 1) && $input_promise__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/tags/show-await.marko", "1:2"), $cg__input_promise && "__tests__/tags/show-await.marko/subscribe/input_promise#0", 0);
		$wi__input_promise__OR__input_flag && _resume_branch($scope1_id);
	}, () => {
		_scope_reason();
		const $scope3_id = _scope_id();
		_html("wait");
	}, void 0, "__tests__/tags/show-await.marko/content#2");
	_scope($scope0_id, {
		"ClosureScopes:input_flag/6": $wi__input_flag && _unfilled_if($scope0_reason, 2) && $input_flag__closures,
		"ClosureScopes:input_promise/5": $wi__input_promise && $input_promise__closures
	}, "__tests__/tags/show-await.marko", 0);
});

// template.marko
const $template = "<button class=open>pend</button><button class=settle>settle</button><!><!>";
const $walks = " b b%c";
const $setup = [[], ["__tests__/template.marko/effect#0"]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#0; b b%;<button class=open>pend</button><button class=settle>settle</button><!><!>",
	"__tests__/template.marko/shell#4": [[
		["__tests__/template.marko/setup/p#6"],
		[],
		["#childScope/0>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c")};${/*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1)}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_show = _write_if($scope0_reason, 1), $ui__input_show = _unfilled_if($scope0_reason, 1), $fg__input_flag = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	let count = 0;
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
				flag: input.flag
			});
			_patch_child_end();
			_client_guard($scope0_reason, 2) && _patch_render($scope1_id, "__tests__/template.marko/setup/input_flag#5");
			_scope($scope1_id, {
				_: _scope_with_id($scope0_id),
				"#childScope/0": _existing_scope($childScope)
			}, "__tests__/template.marko", "6:2");
			return 0;
		}
	}, $scope0_id, "#text/2", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["__tests__/template.marko/shell#4"], $scope0_reason, 1);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	$fg__input_flag && _client_guard($scope0_reason, 1) && _patch_render($scope0_id, "__tests__/template.marko/setup/input_flag#5", "input_flag");
	_patch_let($scope0_id, "__tests__/template.marko/fill/count#1", count);
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "__tests__/template.marko/fill/p#2", p);
	_patch_let($scope0_id, "__tests__/template.marko/fill/resolve#3", resolve);
	_scope($scope0_id, {
		input_flag: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 2)) && input.flag,
		count,
		p: $wi__input_show && p,
		resolve
	}, "__tests__/template.marko", 0, {
		input_flag: ["input.flag"],
		count: "1:6",
		p: "2:6",
		resolve: "3:6"
	}) || $fg__input_flag && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_flag", input.flag, !_server_guard($scope0_reason, 2));
}, 1);
