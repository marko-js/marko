// template.marko
const $placeholder_content__setup = _script("a1", ($scope) => _portal_on($scope, 0, document.body, "click", function() {
	const out = document.getElementById("out");
	out.dataset.hits = String(+(out.dataset.hits || 0) + 1);
}));
const $placeholder_content = _content("a2", "<span>loading</span>", 0, $placeholder_content__setup);
