// tags/show-await.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = [[["PatchAwaitBody:#text/0", "__tests__/tags/show-await.marko/shell#2"]]];
_shells({
	"__tests__/tags/show-await.marko/shell#2": "__tests__/tags/show-await.marko/shell#2;b%bD ;<!><!><p> </p>",
	"__tests__/tags/show-await.marko": [$setup$1, ";b%;<!><!><!>"],
	"__tests__/tags/show-await.marko/shell#3": "__tests__/tags/show-await.marko/shell#3;D ;<b> </b>"
});
var show_await_default = _template("__tests__/tags/show-await.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_rows = _write_guard($scope0_reason, 1), $cg__input_rows = _client_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_rows__closures = new Set();
	_await($scope0_id, "#text/0", input.promise, (x) => {
		const $scope1_id = _scope_id();
		_for_of(input.rows, (row) => {
			const $scope2_id = _scope_id(), $fg__input_rows = _filled_guard($scope0_reason, 1);
			$fg__input_rows && _patch_write($scope2_id, "PatchMarkedWrite:row", row, !_server_guard($scope0_reason, 1));
			_html(`<b>${_text_mark($scope2_id, "#text/0", row, $wg__input_rows, $scope0_reason, 1)}</b>`);
			_script($scope2_id, "__tests__/tags/show-await.marko/effect/row#1", $wg__input_rows, $fg__input_rows);
			_scope($scope2_id, { row }, "__tests__/tags/show-await.marko", "2:4", { row: "2:8" });
		}, 0, $scope1_id, "#text/0", 1, 1, 1, 0, 0, "__tests__/tags/show-await.marko/shell#3", $scope0_reason, 1);
		_html(`<p>${_text_mark($scope1_id, "#text/1", x, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</p>`);
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope1_id, "__tests__/tags/show-await.marko/subscribe/input_rows#0", $cg__input_rows);
		_subscribe(_unfilled_if($scope0_reason, 1) && $input_rows__closures, _scope($scope1_id, {}, "__tests__/tags/show-await.marko", "1:2"), $cg__input_rows && "__tests__/tags/show-await.marko/subscribe/input_rows#0");
	}, 1, 0, 1, $scope0_reason, 0);
	_scope($scope0_id, { "ClosureScopes:input_rows/5": _write_if($scope0_reason, 1) && _unfilled_if($scope0_reason, 1) && $input_rows__closures }, "__tests__/tags/show-await.marko", 0);
});

// template.marko
const $template = "<button class=open>pend</button><button class=settle>settle</button><output></output><!><!>";
const $walks = " b c%c";
const $setup = [[], ["__tests__/template.marko/effect#0"]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#0; b c%;<button class=open>pend</button><button class=settle>settle</button><output></output><!><!>",
	"__tests__/template.marko/shell#3": [[
		["__tests__/template.marko/setup/p#5"],
		[],
		["#childScope/0>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c")};${/*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1)}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_show = _write_if($scope0_reason, 1), $ui__input_show = _unfilled_if($scope0_reason, 1), $fg__input_rows = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	let p = input.promise;
	let resolve = void 0;
	_html(`<button class=open>pend</button>${_el_mark($scope0_id, "#button/0")}<button${_attr("disabled", !resolve)} class=settle>settle</button>${_el_mark($scope0_id, "#button/1")}<output></output>`);
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_set_scope_reason(2 | _updates_from($scope0_reason, 2) << 3);
			const $childScope = _peek_scope_id($scope1_id, "#childScope/0", 0);
			show_await_default({
				promise: p,
				rows: input.rows
			});
			_patch_child_end();
			_client_guard($scope0_reason, 2) && _patch_render($scope1_id, "__tests__/template.marko/setup/input_rows#4");
			_scope($scope1_id, {
				_: _scope_with_id($scope0_id),
				"#childScope/0": _existing_scope($childScope)
			}, "__tests__/template.marko", "6:2");
			return 0;
		}
	}, $scope0_id, "#text/2", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["__tests__/template.marko/shell#3"], $scope0_reason, 1);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	$fg__input_rows && _client_guard($scope0_reason, 1) && _patch_render($scope0_id, "__tests__/template.marko/setup/input_rows#4", "input_rows");
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "__tests__/template.marko/fill/p#1", p);
	_patch_let($scope0_id, "__tests__/template.marko/fill/resolve#2", resolve);
	_scope($scope0_id, {
		input_rows: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 2)) && input.rows,
		p: $wi__input_show && p,
		resolve
	}, "__tests__/template.marko", 0, {
		input_rows: ["input.rows"],
		p: "1:6",
		resolve: "2:6"
	}) || $fg__input_rows && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_rows", input.rows, !_server_guard($scope0_reason, 2));
}, 1);
