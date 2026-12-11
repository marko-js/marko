// template.marko
const $Body_content__walks = "b%c";
const $Body_content__template = "<!><!><!>";
_shells({
	a7: "a7 !a0; D%c%;<button class=inc><!>:<!></button>",
	a: "a !a8; b b%;<button class=open>pend</button><button class=settle>settle</button><!><!>",
	a6: [[[[">a>Pa", "a7"], ">a>a4"]], `;${/*@__PURE__*/ ((_w0) => `b/${_w0}&b`)($Body_content__walks)};${/*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($Body_content__template)}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_show = _write_if($scope0_reason, 2), $ui__input_show = _unfilled_if($scope0_reason, 2), $fg__input_label = _filled_guard($scope0_reason, 3);
	const $scope0_id = _scope_id();
	const $p__closures = /* @__PURE__ */ new Set();
	let p = input.promise;
	let resolve = void 0;
	_html(`<button class=open>pend</button>${_el_mark($scope0_id, "a")}<button${_attr("disabled", true)} class=settle>settle</button>${_el_mark($scope0_id, "b")}`);
	const Body = { content: _content("a3", ({ label }) => {
		const $scope2_id = _scope_id();
		const $Body_content__label__closures = /* @__PURE__ */ new Set();
		const $scope2_reason = _scope_reason(), $cg__label = _client_guard($scope2_reason, 0);
		_await($scope2_id, "a", p, (x) => {
			const $scope3_id = _scope_id();
			let q = label;
			_html(`<button class=inc>${_text_mark($scope3_id, "b", q)}:${_text_mark($scope3_id, "c", x, 2)}</button>${_el_mark($scope3_id, "a")}`);
			_script($scope3_id, "a0");
			$cg__label && _patch_render($scope3_id, "a1");
			_filled_guard($scope2_reason, 0) && _patch_let($scope3_id, "a2", q);
			_subscribe(_unfilled_if($scope2_reason, 0) && $Body_content__label__closures, _scope($scope3_id, { f: q }), $cg__label && "a1");
		}, 1, 1);
		_subscribe($p__closures, _scope($scope2_id, {
			_: _scope_with_id($scope0_id),
			m: _write_if($scope2_reason, 0) && (_unfilled_if($scope2_reason, 0) || _unfilled_if($scope0_reason, 2)) && $Body_content__label__closures
		}), "a4", 0);
		_resume_branch($scope2_id);
	}, $scope0_id) };
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_set_scope_reason(_updates_from($scope0_reason, 3) << 1);
			const $childScope = _peek_scope_id($scope1_id, "a", 0, 0, $scope0_id);
			Body.content({ label: input.label });
			_patch_child_end($childScope, $scope0_id);
			_client_guard($scope0_reason, 3) && _patch_render($scope1_id, "a5");
			_scope($scope1_id, {
				_: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id),
				a: _existing_scope($childScope)
			});
			return 0;
		}
	}, $scope0_id, "c", 1, _write_guard($scope0_reason, 2), 1, 0, 0, ["a6"], $scope0_reason, 2);
	_script($scope0_id, "a8");
	$fg__input_label && _client_guard($scope0_reason, 2) && _patch_render($scope0_id, "a5", "h");
	_filled_guard($scope0_reason, 1) && _patch_let($scope0_id, "a9", p);
	_patch_let($scope0_id, "a10", resolve);
	_scope($scope0_id, {
		h: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 3)) && input.label,
		i: $wi__input_show && p,
		j: resolve,
		l: $p__closures
	}) || $fg__input_label && $ui__input_show && _patch_write($scope0_id, "xh", input.label, !_server_guard($scope0_reason, 3));
}, 1);
