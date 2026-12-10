// tags/wrap.marko
const $template = "<div><!></div>";
const $setup = [[]];
_shells({ b: "b;D%;<div><!></div>" });
var wrap_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html("<div>");
	_dynamic_tag($scope0_id, "a", input.content, {}, 2, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
	_html("</div>");
	_scope($scope0_id, {});
});

// template.marko
_shells({
	a1: "a1;=B2;",
	a: "a !a3;b%b D ;<!><!><button> </button>",
	a2: [[
		[],
		[],
		["a>", $setup]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)("D%l")};${$template}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let read = "none";
	_for_of(input.rows, (row) => {
		const $scope1_id = _scope_id();
		const $wrap_content__subscribers = /* @__PURE__ */ new Set();
		_set_scope_reason(0);
		const $childScope = _peek_scope_id($scope1_id, "a", 0);
		wrap_default({ content: _content("a1", () => {
			_scope_reason();
			const $scope2_id = _scope_id();
			const label = _resume_scoped(() => row.id, "a0", $scope2_id);
			_patch_write($scope2_id, "wa", label, 1);
			_subscribe($wrap_content__subscribers, _scope($scope2_id, {
				a: label,
				_: _scope_with_id($scope1_id)
			}));
		}, $scope1_id, 0) });
		_patch_child_end();
		_scope($scope1_id, {
			M: row?.id,
			B2: $wrap_content__subscribers,
			a: _existing_scope($childScope)
		});
	}, "id", $scope0_id, "a", 1, 1, 1, 0, 0, "a2", $scope0_reason, 0);
	_html(`<button>${_text_mark($scope0_id, "c", read, 1, 0, 0)}</button>${_el_mark($scope0_id, "b")}`);
	_script($scope0_id, "a3");
	_scope($scope0_id, {});
}, 1);
