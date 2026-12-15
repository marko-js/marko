// tags/panel.marko
const $template = "<!><!><!>";
function len(data) {
	return data.label.length;
}
const $setup$1 = [[]];
_shells({
	b: "b;b%;<!><!><!>",
	b1: "b1;D ;<p> </p>"
});
var panel_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_open = _unfilled_if($scope0_reason, 0), $fg__input_data = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	_if(() => {
		if (input.open) {
			const $scope1_id = _scope_id();
			_html(`<p>${_text_mark($scope1_id, "a", len(input.data), _write_guard($scope0_reason, 1), $scope0_reason, 1)}</p>`);
			_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "b0");
			_scope($scope1_id, { _: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id) });
			return 0;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["b1"], $scope0_reason, 0);
	$fg__input_data && _client_guard($scope0_reason, 0) && _patch_render($scope0_id, "b0", "e");
	_scope($scope0_id, { e: _write_if($scope0_reason, 0) && ($ui__input_open || _unfilled_if($scope0_reason, 1)) && input.data }) || $fg__input_data && $ui__input_open && _patch_write($scope0_id, "xe", input.data, !_server_guard($scope0_reason, 1));
});

// template.marko
const $setup = [[[
	"Tb",
	"a3",
	"a2"
]], ["a4"]];
_shells({
	a2: "a2",
	a3: [[
		["a1"],
		[],
		["a>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c")};${/*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template)}`],
	a: [$setup, "; b%;<button>toggle</button><!><!>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_data = _client_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_data__closures = /* @__PURE__ */ new Set();
	const $open__closures = /* @__PURE__ */ new Set();
	let open = true;
	_html(`<button>toggle</button>${_el_mark($scope0_id, "a")}`);
	_try($scope0_id, "b", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_set_scope_reason(2 | _updates_from($scope0_reason, 0) << 3);
		const $childScope = _peek_scope_id($scope1_id, "a", 0);
		panel_default({
			open,
			data: input.data
		});
		_patch_child_end();
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "a0", $cg__input_data);
		_subscribe($open__closures, _subscribe(_unfilled_if($scope0_reason, 0) && $input_data__closures, _scope($scope1_id, {
			_: _scope_with_id($scope0_id),
			a: _existing_scope($childScope)
		}), $cg__input_data && "a0", 0), "a1", 0);
		_resume_branch($scope1_id);
	}, void 0, () => {
		_scope_reason();
		_scope_id();
		_html("caught");
	}, 0, "a2", "a3");
	_script($scope0_id, "a4");
	_patch_let($scope0_id, "a5", open);
	_scope($scope0_id, {
		f: open,
		g: _write_if($scope0_reason, 0) && _unfilled_if($scope0_reason, 0) && $input_data__closures,
		h: $open__closures
	});
}, 1);
