// tags/child.marko
var child_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<button>${_text_mark($scope0_id, "b", input.label, _write_guard($scope0_reason, 1))}</button>${_el_mark($scope0_id, "a")}<a${_attr("href", input.hrefFor("x"))} class=${input.count % 2 ? "odd" : "even"}>x</a>${_el_mark($scope0_id, "c", _write_guard($scope0_reason, 0))}`);
	_script($scope0_id, "b0");
	_scope($scope0_id, { f: input.onToggle });
});

// tags/parent.marko
function $hrefFor(key) {
	return `#${key}`;
}
_resume("c0", $hrefFor);
var parent_default = _template("c", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let $rendered;
	const prefix = "a";
	let shut = false;
	const hrefFor = $hrefFor;
	_if(() => {
		{
			const $scope1_id = _scope_id();
			$rendered = 1;
			const label = shut ? `${prefix}:shut` : `${prefix}:open`;
			_set_scope_reason(10);
			const $childScope = _peek_scope_id();
			child_default({
				label,
				count: input.count,
				hrefFor,
				onToggle: _resume_scoped(function() {
					shut = !shut;
					input.onToggle();
				}, "c1", $scope1_id)
			});
			_scope($scope1_id, {
				c: _write_if($scope0_reason, 0) && label,
				_: _scope_with_id($scope0_id),
				a: _existing_scope($childScope)
			});
			return 0;
		}
	}, $scope0_id, "a", 1, 0);
	_scope($scope0_id, {
		d: $rendered && input.count,
		e: $rendered && input.onToggle,
		f: prefix,
		g: $rendered && shut,
		h: hrefFor
	});
	_resume_branch($scope0_id);
});

// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let count = 0;
	_set_scope_reason(2);
	const $childScope = _peek_scope_id();
	parent_default({
		count,
		onToggle: _resume_scoped(function() {
			count++;
		}, "a0", $scope0_id)
	});
	_scope($scope0_id, {
		b: count,
		a: _existing_scope($childScope)
	});
	_resume_branch($scope0_id);
}, 1);
