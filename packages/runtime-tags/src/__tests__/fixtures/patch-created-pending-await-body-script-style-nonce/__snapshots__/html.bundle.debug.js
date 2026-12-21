// tags/holder.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = [[]];
_shells({
	"__tests__/tags/holder.marko/shell#7": "__tests__/tags/holder.marko/shell#7 PatchNonce:=#script/0=#style/1=#style/2!__tests__/tags/holder.marko/effect/input_attrs#1; b b bD ;<script>window.fromPending = 1<\/script><style>.x { color: red }</style><style>.y { color: blue }</style><p> </p>",
	"__tests__/tags/holder.marko/shell#5": [[[["PatchAwaitBody:#text/0", "__tests__/tags/holder.marko/shell#7"]]], ";b%;<!><!><!>"],
	"__tests__/tags/holder.marko": "__tests__/tags/holder.marko;b%;<!><!><!>",
	"__tests__/tags/holder.marko/shell#4": [[[[
		"PatchTryBody:#text/0",
		"__tests__/tags/holder.marko/shell#5",
		"",
		"__tests__/tags/holder.marko/content#3"
	]]], ";b%;<!><!><!>"]
});
var holder_default = _template("__tests__/tags/holder.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_attrs = _client_guard($scope0_reason, 4), $ui__input_show = _unfilled_if($scope0_reason, 2), $wi__input_show__OR__input_promise__OR__input_attrs = _write_if($scope0_reason, 1), $ui__input_promise = _unfilled_if($scope0_reason, 3), $ui__input_attrs = _unfilled_if($scope0_reason, 4), $wi__input_show = _write_if($scope0_reason, 2), $cg__input_show = _client_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	let $input_attrs__closures;
	let $input_promise__closures;
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			$input_attrs__closures ||= new Set();
			$input_promise__closures ||= new Set();
			_try($scope1_id, "#text/0", () => {
				const $scope2_reason = _scope_reason();
				const $scope2_id = _scope_id();
				_await($scope2_id, "#text/0", input.promise, (value) => {
					const $scope3_id = _scope_id();
					_html(`<script${_attr_nonce()}>window.fromPending = 1<\/script><style${_attr_nonce()}>.x { color: red }</style><style${_attrs({
						nonce: _patch_nonce(),
						...input.attrs
					}, "#style/2", $scope3_id, "style", 2, $scope0_reason, 4)}>.y { color: blue }</style>${_el_mark($scope3_id, "#style/2")}<p>${_text_mark($scope3_id, "#text/3", value, _write_guard($scope0_reason, 3), $scope0_reason, 3)}</p>`);
					_script($scope3_id, "__tests__/tags/holder.marko/effect/input_attrs#1");
					_unfilled_if($scope0_reason, 4) && _patch_subscribe($scope3_id, "__tests__/tags/holder.marko/subscribe/input_attrs#2", $cg__input_attrs);
					_subscribe(_unfilled_if($scope0_reason, 4) && $input_attrs__closures, _scope($scope3_id, {}, "__tests__/tags/holder.marko", "4:6", { "EventAttributes:#style/2": ["...input.attrs", "7:22"] }), $cg__input_attrs && "__tests__/tags/holder.marko/subscribe/input_attrs#2");
				}, 1, 0, 0, $scope0_reason, 3);
				_unfilled_if($scope0_reason, 3) && _patch_subscribe($scope2_id, "__tests__/tags/holder.marko/subscribe/input_promise#0", 1);
				$wi__input_show__OR__input_promise__OR__input_attrs && _subscribe(_unfilled_if($scope0_reason, 3) && $input_promise__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }, "__tests__/tags/holder.marko", "2:4"), _client_guard($scope0_reason, 3) && "__tests__/tags/holder.marko/subscribe/input_promise#0", 0);
				$wi__input_show__OR__input_promise__OR__input_attrs && _resume_branch($scope2_id);
			}, () => {
				_scope_reason();
				const $scope4_id = _scope_id();
				_html("loading");
			}, void 0, "__tests__/tags/holder.marko/content#3");
			$wi__input_show__OR__input_promise__OR__input_attrs && _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/tags/holder.marko", "1:2");
			return 0;
		}
	}, $scope0_id, "#text/0", 1, _write_guard($scope0_reason, 2), 1, 0, 0, ["__tests__/tags/holder.marko/shell#4"], $scope0_reason, 2);
	_scope($scope0_id, {
		input_promise: $wi__input_show && ($ui__input_show || $ui__input_promise) && input.promise,
		input_attrs: $wi__input_show && ($ui__input_show || $ui__input_attrs) && input.attrs,
		"ClosureScopes:input_attrs/7": _write_if($scope0_reason, 4) && ($ui__input_attrs || $ui__input_show) && $input_attrs__closures,
		"ClosureScopes:input_promise/6": _write_if($scope0_reason, 3) && ($ui__input_promise || $ui__input_show) && $input_promise__closures
	}, "__tests__/tags/holder.marko", 0, {
		input_promise: ["input.promise"],
		input_attrs: ["input.attrs"]
	}) || (_filled_guard($scope0_reason, 3) && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_promise", input.promise, !_server_guard($scope0_reason, 3)) && $cg__input_show && _patch_subscribers($scope0_id, "__tests__/tags/holder.marko/subscribers/input_promise#6", "input_promise"), _filled_guard($scope0_reason, 4) && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_attrs", input.attrs, !_server_guard($scope0_reason, 4)) && $cg__input_show && _patch_subscribers($scope0_id, "__tests__/tags/holder.marko/subscribers/input_attrs#8", "input_attrs"));
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c");
const $setup = [
	[],
	[],
	["#childScope/0>", $setup$1]
];
_shells({ "__tests__/template.marko": [$setup, `;${((_w0) => `b/${_w0}&b`)("b%c")};${((_w0) => `<!>${_w0}<!>`)($template$1)}`] });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_set_scope_reason(_updates_from($scope0_reason, 0) << 1 | _updates_from($scope0_reason, 1) << 3 | _updates_from($scope0_reason, 2) << 5 | _updates_from($scope0_reason, 3) << 7 | _updates_from($scope0_reason, 4) << 9);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	holder_default({
		show: input.show,
		promise: input.promise,
		attrs: input.attrs
	});
	_patch_child_end();
	_scope($scope0_id, { "#childScope/0": _existing_scope($childScope) }, "__tests__/template.marko", 0);
}, 1);
