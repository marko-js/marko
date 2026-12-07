// tags/child.marko
var child_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_x = _write_guard($scope0_reason, 1), $wi__input_x = _write_if($scope0_reason, 1), $wi__input_k = _write_if($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $input_x__closures = /* @__PURE__ */ new Set();
	const Leaf = { content: _content("b0", ({ q }) => {
		const $scope3_id = _scope_id();
		const $scope3_reason = _scope_reason();
		_html(`<u>${_text_mark($scope3_id, "a", q, _write_guard($scope3_reason, 0))}</u>`);
		_write_if($scope3_reason, 0) && _scope($scope3_id, {});
	}, $scope0_id) };
	const Outer = { content: _content("b5", ({ k }) => {
		const $scope1_id = _scope_id();
		const $Outer_content__k__closures = /* @__PURE__ */ new Set();
		const $Outer_content__v__closures = /* @__PURE__ */ new Set();
		const $scope1_reason = _scope_reason(), $wg__k = _write_guard($scope1_reason, 0), $wi__k = _write_if($scope1_reason, 0);
		const v = input.x + k;
		({ content: _content("b1", () => {
			const $scope2_id = _scope_id();
			_scope_reason();
			_html(`<i>${_text_mark($scope2_id, "a", input.x, $wg__input_x)}</i><b>${_text_mark($scope2_id, "b", k, $wg__k)}</b>`);
			_set_scope_reason(($wg__input_x || $wg__k) << 1);
			const $childScope = _peek_scope_id();
			Leaf.content({ q: v });
			($wi__input_x || $wi__k) && _subscribe($Outer_content__v__closures, _subscribe($wi__k && $Outer_content__k__closures, _subscribe($wi__input_x && $input_x__closures, _scope($scope2_id, {
				_: _scope_with_id($scope1_id),
				c: _existing_scope($childScope),
				Cf: $wi__input_x && 1
			}), "b2", $wg__input_x || $wg__k), "b3", $wg__input_x || $wg__k), "b4", $wg__input_x || $wg__k);
		}, $scope1_id) }).content({});
		($wi__input_x || $wi__k) && _subscribe($wi__input_x && $input_x__closures, _scope($scope1_id, {
			d: $wi__input_x && k,
			_: _scope_with_id($scope0_id),
			g: $wi__k && $Outer_content__k__closures,
			h: $Outer_content__v__closures
		}), "b6", 0);
		($wi__input_x || $wi__k) && $wg__input_x && _resume_branch($scope1_id);
	}, $scope0_id) };
	_set_scope_reason(_write_guard($scope0_reason, 2) << 1);
	const $childScope2 = _peek_scope_id();
	Outer.content({ k: input.k });
	_write_if($scope0_reason, 0) && _scope($scope0_id, {
		d: $wi__input_k && input.x,
		f: $wi__input_x && $input_x__closures,
		a: $wi__input_k && _existing_scope($childScope2)
	});
});

// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let x = 1;
	_set_scope_reason(42);
	const $childScope = _peek_scope_id();
	child_default({
		x,
		k: x
	});
	_html(`<button>inc</button>${_el_mark($scope0_id, "b")}`);
	_script($scope0_id, "a0");
	_scope($scope0_id, {
		c: x,
		a: _existing_scope($childScope)
	});
}, 1);
