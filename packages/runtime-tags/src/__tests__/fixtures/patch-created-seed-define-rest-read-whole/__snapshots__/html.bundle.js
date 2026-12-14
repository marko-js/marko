// tags/child.marko
const $A_content__walks = "b%c";
const $A_content__template = "<!><!><!>";
const $template = /*@__PURE__*/ ((_w0) => `<!>${_w0}<button class=s> </button>`)($A_content__template);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}& D l`)($A_content__walks);
const $setup = [[], ["b7"]];
_shells({
	b: `b !b7;${((_w0) => `b/${_w0}& D l`)($A_content__walks)};${((_w0) => `<!>${_w0}<button class=s> </button>`)($A_content__template)}`,
	b4: "b4 b9!b2; D ;<button class=a> </button>"
});
var child_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	const A = { content: _content("b5", ({ calc, ...rest }) => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason();
		let n = 0;
		_if(() => {
			{
				const $scope2_id = _scope_id();
				const g = _resume_scoped(() => n + JSON.stringify(rest), "b0", $scope2_id);
				_html(`<button class=a>${_text_mark($scope2_id, "b", n)}</button>${_el_mark($scope2_id, "a")}`);
				_script($scope2_id, "b2");
				_patch_render($scope2_id, "b3", _filled_guard($scope1_reason, 1) && "^e");
				_scope($scope2_id, {
					d: g,
					_: _scope_with_id($scope1_id)
				});
				return 0;
			}
		}, $scope1_id, "a", 1, 0, 1, 0, 0, ["b4"], 0, 0);
		_patch_let($scope1_id, "b6", n);
		_scope($scope1_id, {
			d: calc,
			e: rest,
			f: n
		}) || _filled_guard($scope1_reason, 1) && _patch_write($scope1_id, "xe", rest, !_server_guard($scope1_reason, 1));
		_resume_branch($scope1_id);
	}, $scope0_id) };
	let s = 0;
	_set_scope_reason(2 | _updates_from($scope0_reason, 0) << 3);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	A.content({
		calc: _resume_scoped(function() {
			return s;
		}, "b1", $scope0_id),
		label: input.label
	});
	_patch_child_end();
	_html(`<button class=s>${_text_mark($scope0_id, "c", s)}</button>${_el_mark($scope0_id, "b")}`);
	_script($scope0_id, "b7");
	_patch_let($scope0_id, "b8", s);
	_scope($scope0_id, {
		g: s,
		a: _existing_scope($childScope)
	});
});

// template.marko
_shells({
	a: "a;b%;<!><!><!>",
	a1: [[
		[],
		[],
		["a>", $setup]
	], `;${/*@__PURE__*/ ((_w0) => `b/${_w0}&`)($walks)};${/*@__PURE__*/ ((_w0) => `<!>${_w0}`)($template)}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_show = _unfilled_if($scope0_reason, 0), $fg__input_label = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_set_scope_reason(_updates_from($scope0_reason, 1) << 1);
			const $childScope = _peek_scope_id($scope1_id, "a", 0);
			child_default({ label: input.label });
			_patch_child_end();
			_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "a0");
			_scope($scope1_id, {
				_: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id),
				a: _existing_scope($childScope)
			});
			return 0;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["a1"], $scope0_reason, 0);
	$fg__input_label && _client_guard($scope0_reason, 0) && _patch_render($scope0_id, "a0", "e");
	_scope($scope0_id, { e: _write_if($scope0_reason, 0) && ($ui__input_show || _unfilled_if($scope0_reason, 1)) && input.label }) || $fg__input_label && $ui__input_show && _patch_write($scope0_id, "xe", input.label, !_server_guard($scope0_reason, 1));
}, 1);
