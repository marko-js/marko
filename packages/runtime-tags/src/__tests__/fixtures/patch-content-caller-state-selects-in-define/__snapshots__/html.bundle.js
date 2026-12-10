// tags/text-area.marko
const $Actions_content__walks = "b%c";
const $Actions_content__template = "<!><!><!>";
const $template = /*@__PURE__*/ ((_w0) => `<div>${_w0}</div>`)($Actions_content__template);
const $walks = /*@__PURE__*/ ((_w0) => `D/${_w0}&l`)($Actions_content__walks);
const $setup$1 = [["a>"]];
_shells({
	b: `b a>;${((_w0) => `D/${_w0}&l`)($Actions_content__walks)};${((_w0) => `<div>${_w0}</div>`)($Actions_content__template)}`,
	b2: "b2;D l%;<span> </span><!><!>"
});
var text_area_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_error = _client_guard($scope0_reason, 1), $wg__input_error = _write_guard($scope0_reason, 1), $wg__input_actions = _write_guard($scope0_reason, 2), $cg__input_actions = _client_guard($scope0_reason, 2), $wi__input_error__OR__input_actions = _write_if($scope0_reason, 0), $wi__input_error = _write_if($scope0_reason, 1), $ui__input_error = _unfilled_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_error__closures = /* @__PURE__ */ new Set();
	const $input_actions__closures = /* @__PURE__ */ new Set();
	const Actions = { content: _content("b3", () => {
		const $scope1_id = _scope_id();
		_scope_reason();
		_if(() => {
			if (input.error) {
				const $scope2_id = _scope_id();
				_html(`<span>${_text_mark($scope2_id, "a", input.error, $wg__input_error, $scope0_reason, 1)}</span>`);
				_dynamic_tag($scope2_id, "b", input.actions, {}, 2, 0, 0, $wg__input_actions, $scope0_reason, 2);
				$cg__input_error && _patch_render($scope2_id, "b0");
				$cg__input_actions && _patch_render($scope2_id, "b1");
				_subscribe(_unfilled_if($scope0_reason, 2) && $input_actions__closures, _subscribe(_unfilled_if($scope0_reason, 1) && $input_error__closures, _scope($scope2_id, {
					_: $wi__input_error__OR__input_actions && _scope_with_id($scope1_id),
					Cf: $wi__input_error && 1
				}), $cg__input_error && "b0", $wg__input_error || $wg__input_actions), $cg__input_actions && "b1", $wg__input_error || $wg__input_actions);
				$wg__input_error || $wg__input_actions || _resume_branch($scope2_id);
				return 0;
			}
		}, $scope1_id, "a", 1, $wg__input_error, 1, 0, 0, ["b2"], $scope0_reason, 1);
		$cg__input_error && _patch_render($scope1_id, "b4");
		$wi__input_error__OR__input_actions && _subscribe(_unfilled_if($scope0_reason, 1) && $input_error__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), $cg__input_error && "b4", $wg__input_error);
		$wg__input_error || $wi__input_error__OR__input_actions && _resume_branch($scope1_id);
	}, $scope0_id) };
	_html("<div>");
	const $childScope = _peek_scope_id($scope0_id, "a", 1);
	Actions.content({});
	_patch_child_end();
	_html("</div>");
	_scope($scope0_id, {
		e: $wi__input_error && ($ui__input_error || _unfilled_if($scope0_reason, 2)) && input.actions,
		f: $wi__input_error && $input_error__closures,
		g: _write_if($scope0_reason, 2) && $input_actions__closures,
		a: _existing_scope($childScope)
	}) || _filled_guard($scope0_reason, 2) && $ui__input_error && _patch_write($scope0_id, "xe", input.actions, !_server_guard($scope0_reason, 2)) && $cg__input_error && _patch_subscribers($scope0_id, "b5", "e");
});

// template.marko
const $setup = [
	[],
	["a1"],
	["a>", $setup$1]
];
_shells({ a: [$setup, `;${((_w0) => `/${_w0}& bD l`)($walks)};${((_w0) => `${_w0}<button>toggle</button><p> </p>`)($template)}`] });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let error = "bad";
	_set_scope_reason(10);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	text_area_default({
		error,
		actions: attrTag({ content: _content_resume("a0", () => {
			_scope_reason();
			_scope_id();
			_html("<button>send</button>");
		}, $scope0_id) })
	});
	_patch_child_end();
	_html(`<button>toggle</button>${_el_mark($scope0_id, "b")}<p>${_text_mark($scope0_id, "c", input.title, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</p>`);
	_script($scope0_id, "a1");
	_patch_let($scope0_id, "a2", error);
	_scope($scope0_id, {
		g: error,
		a: _existing_scope($childScope)
	});
}, 1);
