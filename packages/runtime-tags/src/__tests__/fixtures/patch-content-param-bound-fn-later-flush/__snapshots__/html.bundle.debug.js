// tags/sink.marko
const $template$2 = "<button class=call>call</button>";
const $walks$2 = " b";
const $setup$2 = [[]];
_shells({ "__tests__/tags/sink.marko": "__tests__/tags/sink.marko; ;<button class=call>call</button>" });
var sink_default = _template("__tests__/tags/sink.marko", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_fn = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_html(`<button class=call>call</button>${_el_mark($scope0_id, "#button/0")}`);
	_script($scope0_id, "__tests__/tags/sink.marko_0_input_fn#3", 1, $fg__input_fn);
	_scope($scope0_id, { input_fn: input.fn }, "__tests__/tags/sink.marko", 0, { input_fn: ["input.fn"] }) || $fg__input_fn && _patch_write($scope0_id, "PatchMarkedWrite:input_fn", input.fn, !_server_guard($scope0_reason, 0));
});

// tags/wrap.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = [[]];
_shells({ "__tests__/tags/wrap.marko": "__tests__/tags/wrap.marko;b%;<!><!><!>" });
var wrap_default = _template("__tests__/tags/wrap.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_content__OR__input_title__OR__input_promise = _unfilled_if($scope0_reason, 2), $fg__input_content = _filled_guard($scope0_reason, 3), $fg__input_title = _filled_guard($scope0_reason, 4), $fg__input_promise = _filled_guard($scope0_reason, 5);
	const $scope0_id = _scope_id();
	$fg__input_title && _patch_write($scope0_id, "PatchMarkedWrite:input_title", input.title, !_server_guard($scope0_reason, 4));
	_dynamic_tag($scope0_id, "#text/0", input.content, {
		fn: _bind_resume(() => {
			document.getElementById("out").textContent = "v:" + input.title;
		}, "__tests__/tags/wrap.marko_0/fn", $scope0_id),
		promise: input.promise
	}, 1, 0, 0, _write_guard($scope0_reason, 2), $scope0_reason, 2, 0, 3);
	(!_client_guard($scope0_reason, 3) || !_client_guard($scope0_reason, 4) || !_client_guard($scope0_reason, 5)) && _patch_render($scope0_id, "__tests__/tags/wrap.marko_0_input_content#3_input_title#4_input_promise#5/setup", (($fg__input_content ? " input_content" : "") + ($fg__input_title ? " input_title" : "") + ($fg__input_promise ? " input_promise" : "")).slice(1), $scope0_reason, 2);
	_scope($scope0_id, {
		input_content: _write_if($scope0_reason, 1) && $ui__input_content__OR__input_title__OR__input_promise && input.content,
		input_title: input.title,
		input_promise: _write_if($scope0_reason, 0) && $ui__input_content__OR__input_title__OR__input_promise && input.promise
	}, "__tests__/tags/wrap.marko", 0, {
		input_content: ["input.content"],
		input_title: ["input.title"],
		input_promise: ["input.promise"]
	}) || ($fg__input_content && _unfilled_if($scope0_reason, 1) && _patch_write($scope0_id, "PatchMarkedWrite:input_content", input.content, !_server_guard($scope0_reason, 3)), $fg__input_promise && _unfilled_if($scope0_reason, 0) && _patch_write($scope0_id, "PatchMarkedWrite:input_promise", input.promise, !_server_guard($scope0_reason, 5)));
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<output id=out></output>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c");
const $setup = [
	[],
	[],
	["#childScope/0>", $setup$1]
];
_shells({
	"__tests__/template.marko_3*content": [[
		[],
		[],
		["#childScope/1>", $setup$2]
	], `;${/*@__PURE__*/ ((_w0) => `D l/${_w0}&`)(" b")};${/*@__PURE__*/ ((_w0) => `<p> </p>${_w0}`)($template$2)}`],
	"__tests__/template.marko_2*content": [[[["PatchAwaitBody:#text/0", "__tests__/template.marko_3*content"]]], ";b%;<!><!><!>"],
	"__tests__/template.marko_1*content": [[[[
		"PatchTryBody:#text/0",
		"__tests__/template.marko_2*content",
		"",
		"__tests__/template.marko_4*content"
	]]]],
	"__tests__/template.marko": [$setup, `;${((_w0) => `b/${_w0}&b`)("b%c")};${((_w0) => `<output id=out></output>${_w0}<!>`)($template$1)}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_title__OR__input_promise = _updates_from($scope0_reason, 0), $uf__input_title = _updates_from($scope0_reason, 1);
	const $scope0_id = _scope_id();
	_html("<output id=out></output>");
	_set_scope_reason($uf__input_title << 1 | $uf__input_title__OR__input_promise << 3 | $uf__input_title__OR__input_promise << 5 | $uf__input_title << 9 | _updates_from($scope0_reason, 2) << 11);
	const $childScope2 = _peek_scope_id($scope0_id, "#childScope/0", 1);
	wrap_default({
		title: input.title,
		promise: input.promise,
		content: _content_resume("__tests__/template.marko_1*content", ({ fn, promise }) => {
			const $scope1_reason = _scope_reason(), $wi__fn__OR__promise = _write_if($scope1_reason, 0), $wi__fn = _write_if($scope1_reason, 1), $wi__promise = _write_if($scope1_reason, 2);
			const $scope1_id = _scope_id(), $ui__input_title__OR__input_promise = _unfilled_if($scope0_reason, 0);
			const $wrap_content__fn__closures = new Set();
			const $wrap_content__promise__closures = new Set();
			_try($scope1_id, "#text/0", () => {
				const $scope2_reason = _scope_reason();
				const $scope2_id = _scope_id();
				_await($scope2_id, "#text/0", promise, (value) => {
					const $scope3_id = _scope_id();
					_html(`<p>${_text_mark($scope3_id, "#text/0", value, 1, 4, 0)}</p>`);
					const $childScope = _peek_scope_id($scope3_id, "#childScope/1", 0);
					sink_default({ fn });
					_patch_child_end();
					_subscribe(_unfilled_if() && $wi__fn && $wrap_content__fn__closures, _scope($scope3_id, { "#childScope/1": _existing_scope($childScope) }, "__tests__/template.marko", "4:6"), "__tests__/template.marko_3_fn#1:3/subscribe");
				}, 1);
				$wi__fn__OR__promise && _subscribe(_unfilled_if() && $wi__promise && $wrap_content__promise__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }, "__tests__/template.marko", "3:4"), "__tests__/template.marko_2_promise#1:4/subscribe", 0);
				$wi__fn__OR__promise && _write_guard($scope1_reason, 2) && _resume_branch($scope2_id);
			}, () => {
				_scope_reason();
				const $scope4_id = _scope_id();
				_html("loading");
			}, void 0, "__tests__/template.marko_4*content");
			$wi__fn__OR__promise && _scope($scope1_id, {
				"ClosureScopes:fn/5": $wi__fn && (_unfilled_if($scope1_reason, 1) || $ui__input_title__OR__input_promise) && $wrap_content__fn__closures,
				"ClosureScopes:promise/6": $wi__promise && (_unfilled_if($scope1_reason, 2) || $ui__input_title__OR__input_promise) && $wrap_content__promise__closures
			}, "__tests__/template.marko", "2:2");
		}, $scope0_id)
	});
	_patch_child_end();
	_scope($scope0_id, { "#childScope/0": _existing_scope($childScope2) }, "__tests__/template.marko", 0);
}, 1);
