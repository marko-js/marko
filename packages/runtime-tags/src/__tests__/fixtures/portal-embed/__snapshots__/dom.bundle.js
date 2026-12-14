// template.marko
const $setup__script = _script("a1", ($scope) => _portal_on($scope, 0, document.body, "click", function(e, el) {
	el.setAttribute("data-hit", "yes");
}));
