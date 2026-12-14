// tags/reader.marko
const $template$1 = "<button>read</button>";
const $setup$2 = [[], ["b0"]];
_shells({ b: "b !b0; ;<button>read</button>" });
var reader_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<button>read</button>${_el_mark($scope0_id, "a")}`);
	_script($scope0_id, "b0");
	_scope($scope0_id, { c: input }) || _filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "xc", input, !_server_guard($scope0_reason, 0));
});

// tags/wrapper.marko
const $template = "<div><!></div>";
const $setup$1 = [[]];
_shells({ c: "c;D%;<div><!></div>" });
var wrapper_default = _template("c", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html("<div>");
	_dynamic_tag($scope0_id, "a", input.content, {}, 2, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
	_html("</div>");
	_scope($scope0_id, {});
});

// template.marko
const $setup = [
	[],
	[],
	["a>", $setup$1]
];
_shells({
	a3: [[
		[],
		[],
		["a>", $setup$2]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)(" b")};${$template$1}`],
	a: [$setup, `;${((_w0) => `/${_w0}&D l`)("D%l")};${((_w0) => `${_w0}<p> </p>`)($template)}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_label__closures = /* @__PURE__ */ new Set();
	let shown = "";
	_set_scope_reason(0);
	const $childScope2 = _peek_scope_id($scope0_id, "a", 1);
	wrapper_default({ content: _content("a3", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		const label = input.label;
		_filled_guard($scope0_reason, 0) && _patch_write($scope1_id, "xb", label, !_server_guard($scope0_reason, 0));
		_set_scope_reason(0);
		const $childScope = _peek_scope_id($scope1_id, "a", 0);
		reader_default({
			read: _resume_scoped(() => label, "a0", $scope1_id),
			onRead: _resume_scoped(function(value) {
				shown = value;
			}, "a1", $scope1_id)
		});
		_patch_child_end();
		$cg__input_label && _patch_render($scope1_id, "a2");
		_subscribe(_unfilled_if($scope0_reason, 0) && $input_label__closures, _scope($scope1_id, {
			b: label,
			_: _scope_with_id($scope0_id),
			a: _existing_scope($childScope)
		}), $cg__input_label && "a2", 0);
		_resume_branch($scope1_id);
	}, $scope0_id, 0) });
	_patch_child_end();
	_html(`<p>${_text_mark($scope0_id, "b", shown, 1, 0, 0)}</p>`);
	_scope($scope0_id, {
		g: _write_if($scope0_reason, 0) && _unfilled_if($scope0_reason, 0) && $input_label__closures,
		a: _existing_scope($childScope2)
	});
}, 1);
