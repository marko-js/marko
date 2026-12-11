// tags/show-await.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = [[["PatchAwaitBody:#text/0", "__tests__/tags/show-await.marko_1*content"]]];
_shells({
	"__tests__/tags/show-await.marko_3*content": "__tests__/tags/show-await.marko_3*content",
	"__tests__/tags/show-await.marko_2*content": "__tests__/tags/show-await.marko_2*content !__tests__/tags/show-await.marko_2;D ;<p> </p>",
	"__tests__/tags/show-await.marko_1*content": [[[[
		"PatchTryBody:#text/0",
		"__tests__/tags/show-await.marko_2*content",
		"__tests__/tags/show-await.marko_3*content"
	]]], ";b%;<!><!><!>"],
	"__tests__/tags/show-await.marko": [$setup$1, ";b%;<!><!><!>"]
});
var show_await_default = _template("__tests__/tags/show-await.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_promise = _write_guard($scope0_reason, 0), $cg__input_promise = _client_guard($scope0_reason, 0), $wi__input_promise = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_await($scope0_id, "#text/0", input.promise, (x) => {
		const $scope1_id = _scope_id();
		const $await_content__x__closures = new Set();
		_try($scope1_id, "#text/0", () => {
			const $scope2_reason = _scope_reason();
			const $scope2_id = _scope_id();
			_html(`<p>${_text_mark($scope2_id, "#text/0", x, $wg__input_promise, $scope0_reason, 0)}</p>`);
			_script($scope2_id, "__tests__/tags/show-await.marko_2", $wg__input_promise);
			_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope2_id, "__tests__/tags/show-await.marko_2_x#1:2/subscribe", $cg__input_promise);
			_subscribe(_unfilled_if($scope0_reason, 0) && $await_content__x__closures, _scope($scope2_id, { _: $wi__input_promise && _scope_with_id($scope1_id) }, "__tests__/tags/show-await.marko", "2:4"), $cg__input_promise && "__tests__/tags/show-await.marko_2_x#1:2/subscribe", $wg__input_promise);
			$wg__input_promise || _resume_branch($scope2_id);
		}, void 0, () => {
			_scope_reason();
			const $scope3_id = _scope_id();
			_html("<i>caught</i>");
		}, 0, "__tests__/tags/show-await.marko_3*content");
		$wi__input_promise && _scope($scope1_id, { "ClosureScopes:x/3": _unfilled_if($scope0_reason, 0) && $await_content__x__closures }, "__tests__/tags/show-await.marko", "1:2");
	}, 1, 0, 1, 0, $scope0_reason, 0);
});

// template.marko
const $template = "<button class=open>pend</button><button class=settle>settle</button><button class=drop>drop</button><output id=out></output><!><!>";
const $walks = " b b c%c";
const $setup = [[], ["__tests__/template.marko_0"]];
_shells({ "__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko_0; b b c%;<button class=open>pend</button><button class=settle>settle</button><button class=drop>drop</button><output id=out></output><!><!>" });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_show = _write_guard($scope0_reason, 1), $fg__input_show = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $p__closures = new Set();
	let p = input.promise;
	let resolve = void 0;
	let keep = true;
	_html(`<button class=open>pend</button>${_el_mark($scope0_id, "#button/0")}<button${_attr("disabled", !resolve)} class=settle>settle</button>${_el_mark($scope0_id, "#button/1")}<button class=drop>drop</button>${_el_mark($scope0_id, "#button/2")}<output id=out></output>`);
	_if(() => {
		if (keep) {
			const $scope1_id = _scope_id();
			_if(() => {
				if (input.show) {
					const $scope2_id = _scope_id();
					_set_scope_reason(2);
					const $childScope = _peek_scope_id($scope2_id, "#childScope/0", 0);
					show_await_default({ promise: p });
					_patch_child_end();
					_subscribe($p__closures, _scope($scope2_id, {
						_: _scope_with_id($scope1_id),
						"#childScope/0": _existing_scope($childScope)
					}, "__tests__/template.marko", "9:4"), "__tests__/template.marko_2_p#0:8/subscribe", 0);
					_resume_branch($scope2_id);
					return 0;
				}
			}, $scope1_id, "#text/0", $wg__input_show, $wg__input_show);
			_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "__tests__/template.marko_1_input_show#0:7/setup");
			_scope($scope1_id, {}, "__tests__/template.marko", "8:2");
			return 0;
		}
	}, $scope0_id, "#text/3");
	_script($scope0_id, "__tests__/template.marko_0");
	$fg__input_show && _patch_render($scope0_id, "__tests__/template.marko_1_input_show#0:7/setup", "input_show");
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "__tests__/template.marko_0_p#8/fill", p);
	_patch_let($scope0_id, "__tests__/template.marko_0_resolve#9/fill", resolve);
	_patch_let($scope0_id, "__tests__/template.marko_0_keep#10/fill", keep);
	_scope($scope0_id, {
		input_show: input.show,
		p,
		resolve,
		"ClosureScopes:p/12": $p__closures
	}, "__tests__/template.marko", 0, {
		input_show: ["input.show"],
		p: "1:6",
		resolve: "2:6"
	}) || $fg__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_show", input.show, !_server_guard($scope0_reason, 1));
}, 1);
