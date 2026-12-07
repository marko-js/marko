// tags/child.marko
var child_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_x = _write_guard($scope0_reason, 1), $wi__input_x = _write_if($scope0_reason, 1), $wi__input_z = _write_if($scope0_reason, 2), $wi__input_x__OR__input_z = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_x__closures = /* @__PURE__ */ new Set();
	const $input_z__closures = /* @__PURE__ */ new Set();
	const Leaf = { content: _content("b0", ({ q }) => {
		const $scope3_id = _scope_id();
		const $scope3_reason = _scope_reason();
		_html(`<u>${_text_mark($scope3_id, "a", q, _write_guard($scope3_reason, 0))}</u>`);
		_write_if($scope3_reason, 0) && _scope($scope3_id, {});
	}, $scope0_id) };
	({ content: _content("b4", ({ k }) => {
		const $scope1_id = _scope_id();
		const $Outer_content__v__closures = /* @__PURE__ */ new Set();
		_scope_reason();
		const v = input.x + k;
		const Inner = { content: _content("b1", ({ z }) => {
			const $scope2_id = _scope_id();
			const $scope2_reason = _scope_reason(), $wg__z = _write_guard($scope2_reason, 0);
			_html(`<i>${_text_mark($scope2_id, "a", input.x + z, $wg__input_x || $wg__z)}</i>`);
			_set_scope_reason($wg__input_x << 1);
			const $childScope = _peek_scope_id();
			Leaf.content({ q: v });
			($wi__input_x || _write_if($scope2_reason, 0)) && _subscribe($wi__input_x && $Outer_content__v__closures, _subscribe($wi__input_x && $input_x__closures, _scope($scope2_id, {
				e: $wi__input_x && z,
				_: _scope_with_id($scope1_id),
				b: $wi__input_x && _existing_scope($childScope),
				Cf: $wi__input_x && 1
			}), "b2", $wg__input_x || $wg__z), "b3", $wg__input_x || $wg__z);
		}, $scope1_id) };
		_set_scope_reason(_write_guard($scope0_reason, 2) << 1);
		const $childScope2 = _peek_scope_id();
		Inner.content({ z: input.z });
		$wi__input_x__OR__input_z && _subscribe($wi__input_z && $input_z__closures, _subscribe($wi__input_x && $input_x__closures, _scope($scope1_id, {
			d: $wi__input_x && k,
			_: _scope_with_id($scope0_id),
			h: $wi__input_x && $Outer_content__v__closures,
			a: $wi__input_z && _existing_scope($childScope2)
		}), "b5", 0), "b6", 0);
		$wi__input_x__OR__input_z && _resume_branch($scope1_id);
	}, $scope0_id) }).content({ k: 1 });
	$wi__input_x__OR__input_z && _scope($scope0_id, {
		d: $wi__input_z && input.x,
		f: $wi__input_x && $input_x__closures,
		g: $wi__input_z && $input_z__closures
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
		z: x
	});
	_html(`<button>inc</button>${_el_mark($scope0_id, "b")}`);
	_script($scope0_id, "a0");
	_scope($scope0_id, {
		c: x,
		a: _existing_scope($childScope)
	});
}, 1);
