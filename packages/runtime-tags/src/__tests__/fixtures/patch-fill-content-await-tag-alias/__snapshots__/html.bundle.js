// tags/frame.marko
const $template$1 = "<section><!></section>";
const $setup$2 = [[]];
_shells({ b: "b;D%;<section><!></section>" });
var frame_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html("<section>");
	_dynamic_tag($scope0_id, "a", input.content, {}, 2, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
	_html("</section>");
	_scope($scope0_id, {});
});

// tags/inner.marko
const $template = /*@__PURE__*/ ((_w0) => `<main>${_w0}<button>toggle</button></main>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `D/${_w0}& l`)("D%l");
const $setup$1 = [
	[],
	["c5"],
	["a>", $setup$2]
];
_shells({
	c7: "c7;D ;<p> </p>",
	c4: [[[[
		"Pa",
		"c7",
		"1"
	], "c3"]], ";b%;<!><!><!>"],
	c: [$setup$1, `;${((_w0) => `D/${_w0}& l`)("D%l")};${((_w0) => `<main>${_w0}<button>toggle</button></main>`)($template$1)}`]
});
var inner_default = _template("c", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	const $input_second__closures = /* @__PURE__ */ new Set();
	const $input_first__closures = /* @__PURE__ */ new Set();
	const $showSecond__closures = /* @__PURE__ */ new Set();
	let showSecond = false;
	_html("<main>");
	_set_scope_reason(0);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	frame_default({ content: _content("c4", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "a", input.first, (value) => {
			const $scope2_id = _scope_id();
			_html(`<p>${_text_mark($scope2_id, "a", value)}</p>`);
			_scope($scope2_id, {});
		}, 1, 1, 0, 0, 0, 0, 1);
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "c0", 1);
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope1_id, "c1", 1);
		_patch_render($scope1_id, "c2", ((_filled_guard($scope0_reason, 0) ? " ^e" : "") + (_filled_guard($scope0_reason, 1) ? " ^f" : "")).slice(1));
		_subscribe($showSecond__closures, _subscribe(_unfilled_if($scope0_reason, 1) && $input_first__closures, _subscribe(_unfilled_if($scope0_reason, 0) && $input_second__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), _client_guard($scope0_reason, 0) && "c0", 0), _client_guard($scope0_reason, 1) && "c1", 0), "c3", 0);
		_resume_branch($scope1_id);
	}, $scope0_id, 0) });
	_patch_child_end();
	_html(`<button>toggle</button>${_el_mark($scope0_id, "b")}</main>`);
	_script($scope0_id, "c5");
	_patch_let($scope0_id, "c6", showSecond);
	_scope($scope0_id, {
		e: input.second,
		f: input.first,
		g: showSecond,
		h: _write_if($scope0_reason, 0) && $input_second__closures,
		i: _write_if($scope0_reason, 1) && $input_first__closures,
		j: $showSecond__closures,
		a: _existing_scope($childScope)
	}) || (_filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "xe", input.second, !_server_guard($scope0_reason, 0)), _filled_guard($scope0_reason, 1) && _patch_write($scope0_id, "xf", input.first, !_server_guard($scope0_reason, 1)));
});

// template.marko
const $setup = [
	[],
	[],
	["a>", $setup$1]
];
_shells({ a: [$setup, `;${((_w0) => `/${_w0}&`)($walks)};${$template}`] });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_set_scope_reason(_updates_from($scope0_reason, 1) << 1 | _updates_from($scope0_reason, 0) << 3);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	inner_default({
		first: input.first,
		second: input.second
	});
	_patch_child_end();
	_scope($scope0_id, { a: _existing_scope($childScope) });
}, 1);
